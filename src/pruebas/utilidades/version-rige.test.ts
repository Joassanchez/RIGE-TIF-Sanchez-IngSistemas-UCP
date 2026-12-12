import { expect, test } from "bun:test";
import { normalizarVersionRige } from "./version-rige";
import { versionRige } from "../../paquetes/rige/aplicacion/respuestas";

const actual = `{"esquema":2,"versionRige":"${versionRige}","x":"versionRige ${versionRige}"}\n`;

test("normaliza solo el literal JSON de versionRige, en texto y en Buffer", () => {
  const esperado = `{"esquema":2,"versionRige":"1.0.0","x":"versionRige ${versionRige}"}\n`;
  expect(normalizarVersionRige(actual)).toBe(esperado);
  expect(normalizarVersionRige(Buffer.from(actual, "utf8"))).toEqual(Buffer.from(esperado, "utf8"));
  expect(normalizarVersionRige(actual + actual)).toBe(esperado + esperado);
});

test("admite otra versión de referencia y deja intactos los demás bytes", () => {
  expect(normalizarVersionRige(actual, "0.9.0")).toBe(`{"esquema":2,"versionRige":"0.9.0","x":"versionRige ${versionRige}"}\n`);
  for (const sinCambio of ["", "{}", `{"versionRige": "${versionRige}"}`, `{"versionRige":"1.0.0"}`]) {
    expect(normalizarVersionRige(sinCambio)).toBe(sinCambio);
  }
  const bytes = Buffer.from([0xff, 0xfe, 0x00]);
  expect(normalizarVersionRige(bytes)).toBe(bytes);
});
