const pages = [
  {
    href: "/pitch.html",
    tag: "PAGE 01",
    title: "Pitch — ข้อเสนอเว็บไซต์",
    desc: "หน้านำเสนอโครงการ ขอบเขตงาน และแพ็กเกจสำหรับ Dr. Kim Clinic",
    skeleton: (
      <>
        <div className="h-3 w-2/3 rounded bg-zinc-300 dark:bg-zinc-600" />
        <div className="h-2 w-full rounded bg-zinc-200 dark:bg-zinc-700" />
        <div className="h-2 w-5/6 rounded bg-zinc-200 dark:bg-zinc-700" />
        <div className="mt-2 grid grid-cols-3 gap-2">
          <div className="h-12 rounded border border-dashed border-zinc-300 dark:border-zinc-600" />
          <div className="h-12 rounded border border-dashed border-zinc-300 dark:border-zinc-600" />
          <div className="h-12 rounded border border-dashed border-zinc-300 dark:border-zinc-600" />
        </div>
      </>
    ),
  },
  {
    href: "/admin.html",
    tag: "PAGE 02",
    title: "Admin — ระบบหลังบ้าน",
    desc: "โครงหน้าจอจัดการคิว บทความ และข้อมูลคลินิกสำหรับทีมงาน",
    skeleton: (
      <>
        <div className="flex gap-2">
          <div className="h-[4.5rem] w-1/4 rounded border border-dashed border-zinc-300 dark:border-zinc-600" />
          <div className="flex flex-1 flex-col gap-2">
            <div className="h-3 w-1/2 rounded bg-zinc-300 dark:bg-zinc-600" />
            <div className="h-2 w-full rounded bg-zinc-200 dark:bg-zinc-700" />
            <div className="h-2 w-full rounded bg-zinc-200 dark:bg-zinc-700" />
            <div className="h-2 w-2/3 rounded bg-zinc-200 dark:bg-zinc-700" />
          </div>
        </div>
      </>
    ),
  },
];

export default function Home() {
  return (
    <main className="min-h-screen bg-zinc-50 font-sans text-zinc-900 [background-image:linear-gradient(to_right,rgba(0,0,0,0.04)_1px,transparent_1px),linear-gradient(to_bottom,rgba(0,0,0,0.04)_1px,transparent_1px)] [background-size:24px_24px] dark:bg-zinc-950 dark:text-zinc-100 dark:[background-image:linear-gradient(to_right,rgba(255,255,255,0.05)_1px,transparent_1px),linear-gradient(to_bottom,rgba(255,255,255,0.05)_1px,transparent_1px)]">
      <div className="mx-auto flex min-h-screen w-full max-w-4xl flex-col justify-center gap-10 px-6 py-16">
        <header className="flex flex-col items-start gap-4">
          <span className="rounded-full border border-dashed border-amber-500 bg-amber-50 px-4 py-1 font-mono text-xs font-semibold tracking-widest text-amber-700 dark:bg-amber-950 dark:text-amber-400">
            WIREFRAME PREVIEW
          </span>
          <h1 className="text-4xl font-bold tracking-tight sm:text-5xl">
            Dr. Kim Clinic
          </h1>
          <p className="max-w-xl text-lg leading-relaxed text-zinc-600 dark:text-zinc-400">
            หน้านี้เป็น <span className="font-semibold">โครงสร้างเว็บไซต์ (wireframe)</span>{" "}
            เพื่อให้เห็นรูปแบบและส่วนประกอบของเว็บไซต์ที่จะได้รับ —
            ยังไม่ใช่ดีไซน์จริง สี ฟอนต์ และภาพทั้งหมดจะถูกออกแบบในขั้นตอนถัดไป
          </p>
        </header>

        <section className="grid gap-6 sm:grid-cols-2">
          {pages.map((p) => (
            <a
              key={p.href}
              href={p.href}
              className="group flex flex-col gap-4 rounded-2xl border-2 border-dashed border-zinc-300 bg-white/80 p-6 backdrop-blur transition-all hover:-translate-y-1 hover:border-zinc-500 hover:shadow-lg dark:border-zinc-700 dark:bg-zinc-900/80 dark:hover:border-zinc-400"
            >
              <div className="flex flex-col gap-2 rounded-xl bg-zinc-50 p-4 dark:bg-zinc-800/60">
                {p.skeleton}
              </div>
              <div className="flex flex-col gap-1">
                <span className="font-mono text-xs tracking-widest text-zinc-400 dark:text-zinc-500">
                  {p.tag}
                </span>
                <h2 className="text-xl font-semibold">{p.title}</h2>
                <p className="text-sm leading-relaxed text-zinc-600 dark:text-zinc-400">
                  {p.desc}
                </p>
              </div>
              <span className="mt-auto text-sm font-medium text-zinc-500 transition-colors group-hover:text-zinc-900 dark:group-hover:text-zinc-100">
                เปิดดูหน้า →
              </span>
            </a>
          ))}
        </section>

        <footer className="border-t border-dashed border-zinc-300 pt-6 font-mono text-xs text-zinc-400 dark:border-zinc-700 dark:text-zinc-500">
          STRUCTURE ONLY — NOT FINAL DESIGN · Dr. Kim Clinic Website Proposal
        </footer>
      </div>
    </main>
  );
}
