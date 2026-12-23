export default function Brand({ title, text }: { title: string; text: string }) {
  return (
    <div className="mx-auto mt-8 max-w-4xl text-center [overflow-wrap:anywhere]">
      <h1 className="text-3xl font-extrabold tracking-tight text-slate-950 md:text-5xl">{title}</h1>
      <p className="mx-auto mt-3 max-w-3xl text-sm leading-6 text-slate-600 sm:text-base">{text}</p>
    </div>
  );
}
