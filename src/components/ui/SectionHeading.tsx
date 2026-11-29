import ScrambleText from './ScrambleText';

interface SectionHeadingProps {
  /** Número da seção, ex.: "01" */
  index: string;
  /** Comando estilo terminal exibido acima, ex.: "cat sobre.txt" */
  command: string;
  title: string;
  id?: string;
}

/**
 * Cabeçalho padrão de seção:
 *   01 ── $ cat sobre.txt
 *   Sobre mim
 */
export default function SectionHeading({ index, command, title, id }: SectionHeadingProps) {
  return (
    <header className="mb-10 md:mb-14">
      <div className="flex items-center gap-3 font-mono text-xs tracking-wider text-muted">
        <span className="text-red">{index}</span>
        <span className="h-px w-10 bg-line-strong" aria-hidden="true" />
        <span>
          <span className="text-cyan">$</span> {command}
        </span>
      </div>
      <h2 id={id} className="mt-4 font-mono text-3xl font-extrabold tracking-tight text-ink sm:text-4xl md:text-5xl">
        <ScrambleText text={title} className="chroma" />
      </h2>
    </header>
  );
}
