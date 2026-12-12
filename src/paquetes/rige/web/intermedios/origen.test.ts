import { describe, expect, test } from "bun:test";
import { conVerificacionDeOrigen } from "./origen";

const puerto = 12345;
const host = `127.0.0.1:${puerto}`;

function doble() {
  let llamadas = 0;
  const respuesta = new Response("estado privado");
  const manejar = conVerificacionDeOrigen(puerto, () => {
    llamadas++;
    return respuesta;
  });
  return { manejar, respuesta, llamadas: () => llamadas };
}

async function rechazo(respuesta: Response | Promise<Response>, estado: number, esperarJson = false) {
  const res = await respuesta;
  expect(res.status).toBe(estado);
  expect(res.headers.get("Content-Type")).toBe(esperarJson ? "application/json; charset=utf-8" : "text/html; charset=utf-8");
  const texto = await res.text();
  expect(texto).toContain("Solicitud rechazada.");
  expect(texto).not.toContain("estado privado");
  return texto;
}

describe("O-1", () => {
  test("admite solo los nombres locales con el puerto propio y rechaza Host ausente", async () => {
    const interno = doble();
    for (const Host of [host, `localhost:${puerto}`, `LocalHost:${puerto}`]) {
      expect(await interno.manejar(new Request("http://127.0.0.1/", { headers: { Host } }))).toBe(interno.respuesta);
    }
    expect(interno.llamadas()).toBe(3);
    let pagina: string | undefined;
    for (const Host of [
      `127.0.0.1:${puerto + 1}`,
      `ajeno.example:${puerto}`,
      "127.0.0.1",
      `localhost.:${puerto}`,
      `[::1]:${puerto}`,
      undefined,
    ]) {
      const solicitud = new Request("http://127.0.0.1/", { headers: Host === undefined ? {} : { Host } });
      if (Host === undefined) expect(solicitud.headers.get("host")).toBeNull();
      const texto = await rechazo(interno.manejar(solicitud), 403);
      pagina ??= texto;
      expect(texto).toBe(pagina);
    }
    expect(interno.llamadas()).toBe(3);
  });
});

describe("O-2", () => {
  test("rechaza sitios ajenos y desconocidos en cualquier ruta, y admite la lista local", async () => {
    const interno = doble();
    for (const ruta of ["/", "/otra", "/api/v1/estado"]) {
      for (const sitio of ["cross-site", "same-site", "desconocido"]) {
        await rechazo(
          interno.manejar(
            new Request(`http://127.0.0.1${ruta}`, {
              headers: { Host: host, "Sec-Fetch-Site": sitio },
            }),
          ),
          403,
          ruta.startsWith("/api/"),
        );
      }
    }
    expect(interno.llamadas()).toBe(0);
    for (const sitio of [undefined, "same-origin", "none"]) {
      expect(
        await interno.manejar(
          new Request("http://127.0.0.1/", {
            headers: sitio === undefined ? { Host: host } : { Host: host, "Sec-Fetch-Site": sitio },
          }),
        ),
      ).toBe(interno.respuesta);
    }
    expect(interno.llamadas()).toBe(3);
  });
});

describe("O-3", () => {
  test("GET llega a todas las rutas, POST solo a /api/v1/resoluciones con Origin y JSON validos", async () => {
    const interno = doble();
    await rechazo(
      interno.manejar(
        new Request("http://127.0.0.1/", {
          method: "POST",
          headers: { Host: "ajeno.example", "Sec-Fetch-Site": "cross-site" },
        }),
      ),
      403,
    );
    for (const method of ["HEAD", "POST", "PUT", "DELETE", "PATCH", "OPTIONS"]) {
      const respuesta = await interno.manejar(new Request("http://127.0.0.1/", { method, headers: { Host: host } }));
      await rechazo(respuesta, 405);
      expect(respuesta.headers.get("Allow")).toBe("GET");
    }

    // POST fuera de /api/v1/resoluciones tambien se rechaza con 405.
    const postEstado = await interno.manejar(
      new Request("http://127.0.0.1/api/v1/estado", {
        method: "POST",
        headers: { Host: host, "Content-Type": "application/json" },
        body: "{}",
      }),
    );
    await rechazo(postEstado, 405, true);
    expect(postEstado.headers.get("Allow")).toBe("GET");

    // POST /api/v1/resoluciones exige Origin local (si existe) y Content-Type application/json.
    const originAjeno = await interno.manejar(
      new Request("http://127.0.0.1/api/v1/resoluciones", {
        method: "POST",
        headers: { Host: host, Origin: "http://evil.example", "Content-Type": "application/json" },
        body: "{}",
      }),
    );
    await rechazo(originAjeno, 403, true);

    const sinJson = await interno.manejar(
      new Request("http://127.0.0.1/api/v1/resoluciones", {
        method: "POST",
        headers: { Host: host, Origin: `http://${host}`, "Content-Type": "text/plain" },
        body: "{}",
      }),
    );
    expect(sinJson.status).toBe(400);

    expect(interno.llamadas()).toBe(0);

    const validoPost = await interno.manejar(
      new Request("http://127.0.0.1/api/v1/resoluciones", {
        method: "POST",
        headers: { Host: host, Origin: `http://${host}`, "Content-Type": "application/json; charset=utf-8" },
        body: '{"proyecto":"/p"}',
      }),
    );
    expect(validoPost).toBe(interno.respuesta);

    for (const method of ["GET", "PUT"]) {
      const noPermitido = await interno.manejar(
        new Request("http://127.0.0.1/api/v1/resoluciones", {
          method,
          headers: { Host: host },
        }),
      );
      await rechazo(noPermitido, 405, true);
      expect(noPermitido.headers.get("Allow")).toBe("POST");
    }

    expect(await interno.manejar(new Request("http://127.0.0.1/", { headers: { Host: host } }))).toBe(interno.respuesta);
    expect(interno.llamadas()).toBe(2);
  });
});

describe("H-4 (W-19, RNF-09 CA-2)", () => {
  test("evalúa el método antes que Origin: 405 con Allow aunque el Origin sea ajeno", async () => {
    const interno = doble();
    for (const [ruta, method, permitido] of [
      ["/", "POST", "GET"],
      ["/api/v1/estado", "POST", "GET"],
      ["/api/v1/estado", "DELETE", "GET"],
      ["/api/v1/resoluciones", "PUT", "POST"],
    ] as const) {
      const respuesta = await interno.manejar(
        new Request(`http://127.0.0.1${ruta}`, {
          method,
          headers: { Host: host, Origin: "http://evil.example", "Content-Type": "application/json" },
          body: "{}",
        }),
      );
      await rechazo(respuesta, 405, ruta.startsWith("/api/"));
      expect(respuesta.headers.get("Allow")).toBe(permitido);
    }
    expect(interno.llamadas()).toBe(0);
  });
});
