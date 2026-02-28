
import { Setup, SetupKind, Dancer } from '@/lib/types';
import { Formation } from '@/components/Formation';

export default function Home() {
  // A mock "Squared Set" setup
  const squaredSet: Setup = {
    kind: SetupKind.Nothing, // "Squared Set" isn't a simple grid kind, but we'll mock it
    rotation: 0,
    eighthRotation: 0,
    people: [
      { id: 0, gender: 'Boy', facing: 'N', moved: false, roll: 'None', slide: 'None', isHead: true, isPhantom: false, isVirtual: false },
      { id: 1, gender: 'Girl', facing: 'N', moved: false, roll: 'None', slide: 'None', isHead: true, isPhantom: false, isVirtual: false },
      { id: 2, gender: 'Boy', facing: 'W', moved: false, roll: 'None', slide: 'None', isHead: false, isPhantom: false, isVirtual: false },
      { id: 3, gender: 'Girl', facing: 'W', moved: false, roll: 'None', slide: 'None', isHead: false, isPhantom: false, isVirtual: false },
      { id: 4, gender: 'Boy', facing: 'S', moved: false, roll: 'None', slide: 'None', isHead: true, isPhantom: false, isVirtual: false },
      { id: 5, gender: 'Girl', facing: 'S', moved: false, roll: 'None', slide: 'None', isHead: true, isPhantom: false, isVirtual: false },
      { id: 6, gender: 'Boy', facing: 'E', moved: false, roll: 'None', slide: 'None', isHead: false, isPhantom: false, isVirtual: false },
      { id: 7, gender: 'Girl', facing: 'E', moved: false, roll: 'None', slide: 'None', isHead: false, isPhantom: false, isVirtual: false },
    ]
  };

  // Grid coordinates for a 4x4-ish squared set visualization
  const positions = [
    { id: 0, x: 1, y: 3 }, { id: 1, x: 2, y: 3 }, // Couple 1 (Heads)
    { id: 2, x: 3, y: 2 }, { id: 3, x: 3, y: 1 }, // Couple 2 (Sides)
    { id: 4, x: 2, y: 0 }, { id: 5, x: 1, y: 0 }, // Couple 3 (Heads)
    { id: 6, x: 0, y: 1 }, { id: 7, x: 0, y: 2 }, // Couple 4 (Sides)
  ];

  return (
    <main className="min-h-screen p-8 bg-gray-50 flex flex-col items-center gap-8">
      <header className="text-center">
        <h1 className="text-3xl font-bold text-gray-900">SD Simulator (TS Port)</h1>
        <p className="text-gray-600">Porting legacy C++ square dance logic to Next.js</p>
      </header>

      <section className="flex flex-col items-center gap-4">
        <h2 className="text-xl font-semibold">Initial Squared Set (Visualization)</h2>
        <Formation setup={squaredSet} positions={positions} />
      </section>
      
      <footer className="mt-auto text-sm text-gray-400">
        Based on SD by William B. Ackerman
      </footer>
    </main>
  );
}
