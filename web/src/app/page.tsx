import { Setup, SetupKind, Dancer } from '@/lib/types';
import { Formation } from '@/components/Formation';

export default function Home() {
  const parallelLines: Setup = {
    kind: SetupKind.S2x4,
    rotation: 0,
    eighthRotation: 0,
    people: [
      { id: 0, gender: 'Boy', facing: 'S', moved: false, roll: 'None', slide: 'None', isHead: true, isPhantom: false, isVirtual: false },
      { id: 1, gender: 'Girl', facing: 'S', moved: false, roll: 'None', slide: 'None', isHead: true, isPhantom: false, isVirtual: false },
      { id: 2, gender: 'Boy', facing: 'S', moved: false, roll: 'None', slide: 'None', isHead: false, isPhantom: false, isVirtual: false },
      { id: 3, gender: 'Girl', facing: 'S', moved: false, roll: 'None', slide: 'None', isHead: false, isPhantom: false, isVirtual: false },
      { id: 4, gender: 'Boy', facing: 'N', moved: false, roll: 'None', slide: 'None', isHead: true, isPhantom: false, isVirtual: false },
      { id: 5, gender: 'Girl', facing: 'N', moved: false, roll: 'None', slide: 'None', isHead: true, isPhantom: false, isVirtual: false },
      { id: 6, gender: 'Boy', facing: 'N', moved: false, roll: 'None', slide: 'None', isHead: false, isPhantom: false, isVirtual: false },
      { id: 7, gender: 'Girl', facing: 'N', moved: false, roll: 'None', slide: 'None', isHead: false, isPhantom: false, isVirtual: false },
    ]
  };

  const quarterTag: Setup = {
    kind: SetupKind.SQtag,
    rotation: 0,
    eighthRotation: 0,
    people: [
      { id: 0, gender: 'Boy', facing: 'E', moved: false, roll: 'None', slide: 'None', isHead: true, isPhantom: false, isVirtual: false },
      { id: 1, gender: 'Girl', facing: 'W', moved: false, roll: 'None', slide: 'None', isHead: true, isPhantom: false, isVirtual: false },
      { id: 2, gender: 'Boy', facing: 'W', moved: false, roll: 'None', slide: 'None', isHead: false, isPhantom: false, isVirtual: false },
      { id: 3, gender: 'Girl', facing: 'E', moved: false, roll: 'None', slide: 'None', isHead: false, isPhantom: false, isVirtual: false },
      { id: 4, gender: 'Boy', facing: 'N', moved: false, roll: 'None', slide: 'None', isHead: true, isPhantom: false, isVirtual: false },
      { id: 5, gender: 'Girl', facing: 'N', moved: false, roll: 'None', slide: 'None', isHead: true, isPhantom: false, isVirtual: false },
      { id: 6, gender: 'Boy', facing: 'S', moved: false, roll: 'None', slide: 'None', isHead: false, isPhantom: false, isVirtual: false },
      { id: 7, gender: 'Girl', facing: 'S', moved: false, roll: 'None', slide: 'None', isHead: false, isPhantom: false, isVirtual: false },
    ]
  };

  return (
    <main className="min-h-screen p-8 bg-gray-50 flex flex-col items-center gap-8">
      <header className="text-center">
        <h1 className="text-3xl font-bold text-gray-900">SD Simulator (TS Port)</h1>
        <p className="text-gray-600">Porting legacy C++ square dance logic to Next.js</p>
      </header>

      <div className="flex flex-wrap justify-center gap-8">
        <section className="flex flex-col items-center gap-4">
          <h2 className="text-xl font-semibold">Parallel Lines (2x4)</h2>
          <Formation setup={parallelLines} />
        </section>

        <section className="flex flex-col items-center gap-4">
          <h2 className="text-xl font-semibold">Quarter Tag (QTag)</h2>
          <Formation setup={quarterTag} />
        </section>
      </div>
      
      <footer className="mt-auto text-sm text-gray-400">
        Based on SD by William B. Ackerman
      </footer>
    </main>
  );
}
