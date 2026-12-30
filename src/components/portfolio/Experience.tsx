import { EDUCATION, EXPERIENCE, type Role } from "@/content";

function Row({ role }: { role: Role }) {
  return (
    <li
      className="grid gap-x-10 gap-y-2 border-t py-8 transition-[padding] duration-300 ease-out hover:md:pl-4 md:grid-cols-[180px_minmax(0,1fr)_minmax(0,1.1fr)]"
    >
      {(role.kind || role.when) && (
        <p className="text-base text-sub md:pt-1.5">
          {role.kind}
          {role.when && <span className="block">{role.when}</span>}
        </p>
      )}
      <div className={role.kind || role.when ? "" : "md:col-span-2"}>
        <h3 className="text-2xl font-semibold tracking-[-0.025em]">{role.title}</h3>
        <p className="text-lg">{role.place}</p>
      </div>
      {role.summary && <p className="max-w-[52ch] text-pretty text-sub md:pt-1">{role.summary}</p>}
    </li>
  );
}

export function Experience({ id }: { id?: string }) {
  return (
    <section id={id} className="section container-page">
      <h2 className="section-title">Experience</h2>
      <ul className="mt-10 border-b md:mt-14">
        {EXPERIENCE.map((role) => (
          <Row key={role.title + role.place} role={role} />
        ))}
      </ul>
    </section>
  );
}

export function Education({ id }: { id?: string }) {
  return (
    <section id={id} className="section container-page">
      <h2 className="section-title">Education</h2>
      <ul className="mt-10 border-b md:mt-14">
        {EDUCATION.map((role) => (
          <Row key={role.title + role.place} role={role} />
        ))}
      </ul>
    </section>
  );
}
