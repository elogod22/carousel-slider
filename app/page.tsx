import Carousel from './components/Carousel';

export default function Home() {
  return (
    <div className="flex min-h-screen items-center justify-center bg-zinc-50 font-sans dark:bg-black">
      <main className="flex min-h-screen w-full max-w-5xl flex-col items-center justify-center py-32 px-16 bg-white dark:bg-black">
        <h1 className="text-4xl font-bold mb-8 text-red-600">Carousel of 5 Slider 😊</h1>
        <Carousel />
      </main>
    </div>
  );
}
