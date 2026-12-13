"use client";

import { MapaLienzo, type PuntoLienzo } from "@/components/sections/MapaLienzo";
import { getContenido, type Lang, type SectorDetalle } from "@/content";

/**
 * Los puntos del mapa de alojamientos de un sector: los alojamientos con
 * coordenadas y, si el sector los pide en `mapaExtra`, puntos del mapa
 * general como el Centro de Visitantes, para orientarse.
 */
export function puntosDeAlojamientos(
  lang: Lang,
  sector: Pick<SectorDetalle, "alojamientos" | "mapaExtra">,
) {
  const { puntosMapa } = getContenido(lang);
  const ubicados = sector.alojamientos.filter(
    (a) => a.lat !== undefined && a.lon !== undefined,
  );
  const puntos: PuntoLienzo[] = ubicados.map((a) => ({
    id: a.id,
    nombre: a.nombre,
    detalle: a.detalleMapa,
    tipo: "alojamiento",
    lat: a.lat as number,
    lon: a.lon as number,
    descripcion: a.tipo,
  }));
  if (!puntos.length) return null;
  for (const id of sector.mapaExtra ?? []) {
    const punto = puntosMapa.find((p) => p.id === id);
    if (punto)
      puntos.push({
        id: punto.id,
        nombre: punto.nombre,
        tipo: punto.tipo,
        lat: punto.lat,
        lon: punto.lon,
        descripcion: punto.descripcion,
      });
  }
  return {
    puntos,
    centro: { lat: puntos[0].lat, lon: puntos[0].lon, zoom: 14 },
  };
}

/** El mapa de alojamientos de un sector, para su página propia. */
export function MapaAlojamientos({
  lang,
  sector,
}: {
  lang: Lang;
  sector: SectorDetalle;
}) {
  const mapa = puntosDeAlojamientos(lang, sector);
  if (!mapa) return null;
  return (
    <div className="dormir__mapa revelar">
      <MapaLienzo lang={lang} puntos={mapa.puntos} centro={mapa.centro} />
    </div>
  );
}
