import { Icon } from "@/components/ui/Icon";
import { SectionHeader } from "@/components/ui/SectionHeader";
import type { SectorDetalle } from "@/content";

/**
 * Dónde comer y comprar en un sector. Va después de los alojamientos y usa
 * las mismas tarjetas, para que se lea como parte de lo mismo.
 */
export function DondeComer({
  comer,
  id,
}: {
  comer: NonNullable<SectorDetalle["comer"]>;
  id?: string;
}) {
  return (
    <section className="seccion" id={id}>
      <div className="contenedor">
        <SectionHeader
          className="revelar"
          titulo={comer.titulo}
          bajada={comer.bajada}
        />

        <div className="alojamientos alojamientos--fila">
          {comer.lugares.map((lugar) => (
            <article className="alojamiento revelar" key={lugar.id}>
              <header className="alojamiento__cabecera">
                <h3>{lugar.nombre}</h3>
                <span className="alojamiento__tipo">{lugar.tipo}</span>
              </header>

              <p className="alojamiento__descripcion">{lugar.descripcion}</p>

              <h4 className="alojamiento__subtitulo">{comer.rotulo}</h4>
              <ul className="alojamiento__servicios">
                {lugar.ofrece.map((cosa) => (
                  <li key={cosa}>
                    <Icon name="check" />
                    {cosa}
                  </li>
                ))}
              </ul>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
