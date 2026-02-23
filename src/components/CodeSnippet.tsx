import { motion } from "motion/react";
import { Copy, Check } from "lucide-react";
import { useState } from "react";

const codeSnippet = `import { NexusAI } from '@nexusai/sdk';

const client = new NexusAI({
  apiKey: process.env.NEXUS_API_KEY
});

async function generateText(prompt: string) {
  const response = await client.models.generate({
    model: 'gpt-4-ultra',
    prompt: prompt,
    max_tokens: 1000,
    temperature: 0.7,
  });
  
  return response.text;
}

// Hello World with AI
const result = await generateText(
  "Write a hello world message"
);

console.log(result);
// Output: "Hello, World! Welcome to the future of AI."`;

export function CodeSnippet() {
  const [copied, setCopied] = useState(false);

  const handleCopy = () => {
    navigator.clipboard.writeText(codeSnippet);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <section className="py-32 relative overflow-hidden">
      {/* Background Glow */}
      <div className="absolute top-1/2 right-0 w-[600px] h-[600px] bg-[var(--electric-orange)] rounded-full blur-[200px] opacity-15" />

      <div className="container mx-auto px-6 relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-5xl sm:text-6xl md:text-7xl font-black tracking-tighter mb-4">
            Developer First
          </h2>
          <p className="text-white/40 text-sm max-w-2xl mx-auto">
            Get started in minutes with our intuitive SDK and comprehensive documentation
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="max-w-4xl mx-auto"
        >
          <div className="glassmorphism rounded-2xl overflow-hidden border border-white/10">
            {/* Terminal Header */}
            <div className="flex items-center justify-between px-6 py-4 border-b border-white/10">
              <div className="flex items-center gap-2">
                <div className="w-3 h-3 rounded-full bg-red-500" />
                <div className="w-3 h-3 rounded-full bg-yellow-500" />
                <div className="w-3 h-3 rounded-full bg-green-500" />
              </div>
              <div className="text-white/40 text-xs">hello-world.ts</div>
              <button
                onClick={handleCopy}
                className="flex items-center gap-2 text-white/60 hover:text-white text-xs transition-colors"
              >
                {copied ? (
                  <>
                    <Check className="w-4 h-4" />
                    Copied!
                  </>
                ) : (
                  <>
                    <Copy className="w-4 h-4" />
                    Copy
                  </>
                )}
              </button>
            </div>

            {/* Code Content */}
            <div className="p-6 font-mono text-sm overflow-x-auto">
              <pre className="text-white/90 leading-relaxed">
                <code>
                  <span className="text-purple-400">import</span>{" "}
                  <span className="text-white">{"{ NexusAI }"}</span>{" "}
                  <span className="text-purple-400">from</span>{" "}
                  <span className="text-green-400">'@nexusai/sdk'</span>;
                  {"\n\n"}
                  <span className="text-purple-400">const</span>{" "}
                  <span className="text-blue-400">client</span>{" "}
                  <span className="text-white">=</span>{" "}
                  <span className="text-purple-400">new</span>{" "}
                  <span className="text-yellow-400">NexusAI</span>
                  <span className="text-white">({"{"}</span>
                  {"\n  "}
                  <span className="text-blue-300">apiKey</span>
                  <span className="text-white">:</span>{" "}
                  <span className="text-white">process.env.</span>
                  <span className="text-blue-300">NEXUS_API_KEY</span>
                  {"\n"}
                  <span className="text-white">{"});"}</span>
                  {"\n\n"}
                  <span className="text-purple-400">async function</span>{" "}
                  <span className="text-yellow-400">generateText</span>
                  <span className="text-white">(</span>
                  <span className="text-orange-400">prompt</span>
                  <span className="text-white">:</span>{" "}
                  <span className="text-blue-400">string</span>
                  <span className="text-white">) {"{"}</span>
                  {"\n  "}
                  <span className="text-purple-400">const</span>{" "}
                  <span className="text-white">response</span>{" "}
                  <span className="text-white">=</span>{" "}
                  <span className="text-purple-400">await</span>{" "}
                  <span className="text-white">client.models.</span>
                  <span className="text-yellow-400">generate</span>
                  <span className="text-white">({"{"}</span>
                  {"\n    "}
                  <span className="text-blue-300">model</span>
                  <span className="text-white">:</span>{" "}
                  <span className="text-green-400">'gpt-4-ultra'</span>,
                  {"\n    "}
                  <span className="text-blue-300">prompt</span>
                  <span className="text-white">:</span>{" "}
                  <span className="text-orange-400">prompt</span>,
                  {"\n    "}
                  <span className="text-blue-300">max_tokens</span>
                  <span className="text-white">:</span>{" "}
                  <span className="text-green-400">1000</span>,
                  {"\n    "}
                  <span className="text-blue-300">temperature</span>
                  <span className="text-white">:</span>{" "}
                  <span className="text-green-400">0.7</span>,
                  {"\n  "}
                  <span className="text-white">{"});"}</span>
                  {"\n  \n  "}
                  <span className="text-purple-400">return</span>{" "}
                  <span className="text-white">response.text;</span>
                  {"\n"}
                  <span className="text-white">{"}"}</span>
                  {"\n\n"}
                  <span className="text-white/40">// Hello World with AI</span>
                  {"\n"}
                  <span className="text-purple-400">const</span>{" "}
                  <span className="text-white">result</span>{" "}
                  <span className="text-white">=</span>{" "}
                  <span className="text-purple-400">await</span>{" "}
                  <span className="text-yellow-400">generateText</span>
                  <span className="text-white">(</span>
                  {"\n  "}
                  <span className="text-green-400">"Write a hello world message"</span>
                  {"\n"}
                  <span className="text-white">);</span>
                  {"\n\n"}
                  <span className="text-white">console.</span>
                  <span className="text-yellow-400">log</span>
                  <span className="text-white">(result);</span>
                  {"\n"}
                  <span className="text-white/40">
                    // Output: "Hello, World! Welcome to the future of AI."
                  </span>
                </code>
              </pre>
            </div>
          </div>

          {/* Quick Stats */}
          <div className="grid grid-cols-3 gap-4 mt-8">
            <div className="glassmorphism rounded-xl p-4 text-center">
              <div className="text-2xl font-black mb-1">5min</div>
              <div className="text-white/40 text-xs">Setup Time</div>
            </div>
            <div className="glassmorphism rounded-xl p-4 text-center">
              <div className="text-2xl font-black mb-1">10+</div>
              <div className="text-white/40 text-xs">Languages</div>
            </div>
            <div className="glassmorphism rounded-xl p-4 text-center">
              <div className="text-2xl font-black mb-1">100%</div>
              <div className="text-white/40 text-xs">Type Safe</div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
