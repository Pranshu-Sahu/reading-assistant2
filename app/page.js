export default function Home() {
  return (
    <main className="min-h-screen bg-slate-50 text-slate-900">
      <div className="mx-auto flex min-h-screen max-w-7xl flex-col gap-6 p-5 sm:p-8">
        <header className="rounded-3xl bg-white p-6 shadow-sm ring-1 ring-slate-200">
          <h1 className="text-3xl font-semibold">Reading Assistant</h1>
          <p className="mt-2 max-w-2xl text-slate-600">
            A clean split-screen layout for book text and definitions.
          </p>
        </header>

        <section className="flex-1 overflow-hidden rounded-[2rem] bg-white shadow-sm ring-1 ring-slate-200">
          <div className="grid h-full grid-cols-1 gap-4 lg:grid-cols-[1.6fr_1fr]">
            <div className="flex flex-col border-b border-slate-200 p-6 lg:border-r lg:border-b-0">
              <h2 className="text-xl font-semibold">Book Text</h2>
              <div className="mt-4 flex-1 overflow-y-auto pr-2 text-slate-700">
                <p className="mb-4 leading-7">
                  Lorem ipsum dolor sit amet, consectetur adipiscing elit. Donec
                  placerat pretium dui, sit amet scelerisque urna gravida vitae.
                  Integer nec dolor finibus, suscipit velit sit amet, egestas
                  nibh.
                </p>
                <p className="mb-4 leading-7">
                  Curabitur vestibulum ante sit amet nulla euismod, in imperdiet
                  magna suscipit. Praesent eget purus sit amet erat pharetra
                  aliquet sed sed urna. Aliquam erat volutpat.
                </p>
                <p className="mb-4 leading-7">
                  Sed vestibulum, eros a molestie aliquet, purus elit volutpat
                  ligula, nec luctus nunc mauris sit amet urna. Nunc euismod
                  arcu nec elit mattis sagittis.
                </p>
                <p className="mb-4 leading-7">
                  Etiam convallis turpis vitae sapien vestibulum, sit amet
                  fermentum purus dictum. Suspendisse potenti.
                </p>
                <p className="mb-4 leading-7">
                  Phasellus vitae nisl imperdiet, vulputate odio vitae, feugiat
                  risus. Nam dictum sodales risus, et scelerisque risus blandit
                  nec.
                </p>
              </div>
            </div>

            <div className="flex flex-col p-6">
              <h2 className="text-xl font-semibold">
                Definitions and Explanations
              </h2>
              <div className="mt-4 space-y-4 overflow-y-auto text-slate-700">
                <div className="rounded-3xl bg-slate-50 p-4 shadow-sm ring-1 ring-slate-200">
                  <h3 className="font-semibold">Term: Lorem Ipsum</h3>
                  <p className="mt-2 text-sm leading-6">
                    A placeholder text often used to demonstrate the visual form
                    of a document without relying on meaningful content.
                  </p>
                </div>
                <div className="rounded-3xl bg-slate-50 p-4 shadow-sm ring-1 ring-slate-200">
                  <h3 className="font-semibold">Explanation</h3>
                  <p className="mt-2 text-sm leading-6">
                    This section is perfect for showing definitions, notes, and
                    short explanations related to the selected passage.
                  </p>
                </div>
                <div className="rounded-3xl bg-slate-50 p-4 shadow-sm ring-1 ring-slate-200">
                  <h3 className="font-semibold">Tip</h3>
                  <p className="mt-2 text-sm leading-6">
                    Use the left pane to scroll through the book text while the
                    right pane stays visible for quick reference.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </section>

        <nav className="flex items-center justify-between rounded-3xl bg-white px-6 py-4 shadow-sm ring-1 ring-slate-200">
          <button className="rounded-full bg-slate-900 px-6 py-3 text-sm font-semibold text-white transition hover:bg-slate-700">
            Previous
          </button>
          <button className="rounded-full bg-slate-900 px-6 py-3 text-sm font-semibold text-white transition hover:bg-slate-700">
            Next
          </button>
        </nav>
      </div>
    </main>
  );
}
