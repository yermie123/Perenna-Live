import { Title } from "@solidjs/meta";
import Counter from "~/components/Counter";

export default function Home() {
  const callPerenna = async () => {
    const result = await fetch("http://localhost:8787", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        message: "Show me my tasks for today",
        includeAudio: true,
      }),
    });

    const data = await result.json();

    console.log("data ", data);

    // Play audio if available
    if (data.audio && data.success) {
      const audio = new Audio(`data:audio/wav;base64,${data.audio}`);
      audio.play();
    }
  };

  return (
    <main>
      <Title>Hello World</Title>
      <h1>Hello world!</h1>
      <Counter />
      <p>
        Visit{" "}
        <a href="https://start.solidjs.com" target="_blank">
          start.solidjs.com
        </a>{" "}
        to learn how to build SolidStart apps.
      </p>
      <button onClick={callPerenna}>Call Perenna</button>
    </main>
  );
}
