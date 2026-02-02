import type {
  ExtensionAPI,
  ToolCallEvent,
  ExtensionContext,
  TurnEndEvent,
  AgentMessage,
  SessionShutdownEvent,
  AgentEndEvent,
} from "@mariozechner/pi-coding-agent";
import { Markdown, type MarkdownTheme } from "@mariozechner/pi-tui";

const quotes = [
  // Haruki Murakami (20 quotes)
  "If you only read the books that everyone else is reading, you can only think what everyone else is thinking. - Haruki Murakami",
  "Memories warm you up from the inside. But they also tear you apart. - Haruki Murakami",
  "Pain is inevitable. Suffering is optional. - Haruki Murakami",
  "And once the storm is over, you won't remember how you made it through, how you managed to survive. You won't even be sure, whether the storm is really over. But one thing is certain. When you come out of the storm, you won't be the same person who walked in. That's what this storm's all about. - Haruki Murakami",
  "If you remember me, then I don't care if everyone else forgets. - Haruki Murakami",
  "What happens when people open their hearts? They get better. - Haruki Murakami",
  "Whatever it is you're seeking won't come in the form you're expecting. - Haruki Murakami",
  "Nobody likes being alone that much. I don't go out of my way to make friends, that's all. It just leads to disappointment. - Haruki Murakami",
  "No matter how much suffering you went through, you never wanted to let go of those memories. - Haruki Murakami",
  "I dream. Sometimes I think that's the only right thing to do. - Haruki Murakami",
  "Don't feel sorry for yourself. Only assholes do that. - Haruki Murakami",
  "Silence, I discover, is something you can actually hear. - Haruki Murakami",
  "Unfortunately, the clock is ticking, the hours are going by. The past increases, the future recedes. Possibilities decreasing, regrets mounting. - Haruki Murakami",
  "Despite your best efforts, people are going to be hurt when it's time for them to be hurt. - Haruki Murakami",
  "I was always hungry for love. Just once, I wanted to know what it was like to get my fill of it. - Haruki Murakami",
  "But I didn't understand then. That I could hurt somebody so badly she would never recover. That a person can, just by living, damage another human being beyond repair. - Haruki Murakami",
  "Listen up - there's no war that will end all wars. - Haruki Murakami",
  "Why do people have to be this lonely? What's the point of it all? Millions of people in this world, all of them yearning, looking to others to satisfy them, yet isolating themselves. Why? Was the earth put here just to nourish human loneliness? - Haruki Murakami",
  "I want you always to remember me. Will you remember that I existed, and that I stood next to you here like this? - Haruki Murakami",
  "If you can love someone with your whole heart, even one person, then there's salvation in life. Even if you can't get together with that person. - Haruki Murakami",

  // James Joyce (20 quotes)
  "Shut your eyes and see. - James Joyce",
  "Think you're escaping and run into yourself. Longest way round is the shortest way home. - James Joyce",
  "History, Stephen said, is a nightmare from which I am trying to awake. - James Joyce",
  "A man of genius makes no mistakes. His errors are volitional and are the portals of discovery. - James Joyce",
  "Love loves to love love. - James Joyce",
  "Every life is in many days, day after day. We walk through ourselves, meeting robbers, ghosts, giants, old men, young men, wives, widows, brothers-in-love, but always meeting ourselves. - James Joyce",
  "He wanted to cry quietly but not for himself: for the words, so beautiful and sad, like music. - James Joyce",
  "They lived and laughed and loved and left. - James Joyce",
  "Life is too short to read a bad book. - James Joyce",
  "Shakespeare is the happy hunting ground of all minds that have lost their balance. - James Joyce",
  "Welcome, O life! I go to encounter for the millionth time the reality of experience and to forge in the smithy of my soul the uncreated conscience of my race. - James Joyce",
  "I am tomorrow, or some future day, what I establish today. I am today what I established yesterday or some previous day. - James Joyce",
  "Mr. Duffy lived a short distance from his body. - James Joyce",
  "Why is it that words like these seem dull and cold? Is it because there is no word tender enough to be your name? - James Joyce",
  "One by one they were all becoming shades. Better pass boldly into that other world, in the full glory of some passion, than fade and wither dismally with age. - James Joyce",
  "I will not serve that in which I no longer believe, whether it calls itself my home, my fatherland, or my church: and I will try to express myself in some mode of life or art as freely as I can and as wholly as I can, using for my defense the only arms I allow myself to use -- silence, exile, and cunning. - James Joyce",
  "You made me confess the fears that I have. But I will tell you also what I do not fear. I do not fear to be alone or to be spurned for another or to leave whatever I have to leave. And I am not afraid to make a mistake, even a great mistake, a lifelong mistake and perhaps as long as eternity too. - James Joyce",
  "All Moanday, Tearday, Wailsday, Thumpsday, Frightday, Shatterday. - James Joyce",
  "Your battles inspired me - not the obvious material battles but those that were fought and won behind your forehead. - James Joyce",
  "Secrets, silent, stony sit in the dark palaces of both our hearts: secrets weary of their tyranny: tyrants willing to be dethroned. - James Joyce",

  // Samuel Beckett (20 quotes)
  "Ever tried. Ever failed. No matter. Try again. Fail again. Fail better. - Samuel Beckett",
  "We are all born mad. Some remain so. - Samuel Beckett",
  "You must go on. I can't go on. I'll go on. - Samuel Beckett",
  "The tears of the world are a constant quantity. For each one who begins to weep somewhere else another stops. The same is true of the laugh. - Samuel Beckett",
  "Nothing is funnier than unhappiness. - Samuel Beckett",
  "Dance first. Think later. It's the natural order. - Samuel Beckett",
  "Habit is a great deadener. - Samuel Beckett",
  "They give birth astride of a grave, the light gleams an instant, then it's night once more. - Samuel Beckett",
  "The end is in the beginning and yet you go on. - Samuel Beckett",
  "I use the words you taught me. If they don't mean anything any more, teach me others. Or let me be silent. - Samuel Beckett",
  "Words are all we have. - Samuel Beckett",
  "Every word is like an unnecessary stain on silence and nothingness. - Samuel Beckett",
  "What do I know of man's destiny? I could tell you more about radishes. - Samuel Beckett",
  "You're on earth. There's no cure for that. - Samuel Beckett",
  "To find a form that accommodates the mess, that is the task of the artist now. - Samuel Beckett",
  "Where I am, I don't know, I'll never know, in the silence you don't know, you must go on, I can't go on, I'll go on. - Samuel Beckett",
  "We are not saints, but we have kept our appointment. How many people can boast as much? - Samuel Beckett",
  "Yes, in my life, since we must call it so, there were three things, the inability to speak, the inability to be silent, and solitude, that's what I've had to make the best of. - Samuel Beckett",
  "Estragon: We always find something, eh Didi, to give us the impression we exist? Vladimir: Yes, yes, we're magicians. - Samuel Beckett",
  "To every man his little cross. Till he dies. And is forgotten. - Samuel Beckett",

  // Elena Ferrante (20 quotes)
  "Children don't know the meaning of yesterday, of the day before yesterday, or even of tomorrow, everything is this, now: the street is this, the doorway is this, the stairs are this, this is Mamma, this is Papa, this is the day, this the night. - Elena Ferrante",
  "Each of us narrates our life as it suits us. - Elena Ferrante",
  "Unlike stories, real life, when it has passed, inclines toward obscurity, not clarity. - Elena Ferrante",
  "Existence is this, I thought, a start of joy, a stab of pain, an intense pleasure, veins that pulse under the skin, there is no other truth to tell. - Elena Ferrante",
  "The circle of an empty day is brutal and at night it tightens around your neck like a noose. - Elena Ferrante",
  "Words: with them you can do and undo as you please. - Elena Ferrante",
  "There are people who leave and people who know how to be left. - Elena Ferrante",
  "If nothing could save us, not money, not a male body, and not even studying, we might as well destroy everything immediately. - Elena Ferrante",
  "Not for you, you're my brilliant friend, you have to be the best of all, boys and girls. - Elena Ferrante",
  "Where is it written that lives should have a meaning? - Elena Ferrante",
  "We don't know anything about people, even those with whom we share everything. - Elena Ferrante",
  "Her quickness of mind was like a hiss, a dart, a lethal bite. - Elena Ferrante",
  "Become. It was a verb that had always obsessed me...I wanted to become, even though I had never known what. And I had become, that was certain, but without an object, without a real passion, without a determined ambition. - Elena Ferrante",
  "You see? In the fairy tales one does as one wants, and in reality one does what one can. - Elena Ferrante",
  "I am what I am and I have to accept myself; I was born like this, in this city, with this dialect, without money; I will give what I can give, I will take what I can take, I will endure what has to be endured. - Elena Ferrante",
  "Life was like that, that's all, we grew up with the duty to make it difficult for others before they made it difficult for us. - Elena Ferrante",
  "I would always be afraid: afraid of saying the wrong thing, of using an exaggerated tone, of dressing unsuitably, of revealing petty feelings, of not having interesting thoughts. - Elena Ferrante",
  "The waste of intelligence. A community that finds it natural to suffocate with the care of home and children so many women's intellectual energies is its own enemy and doesn't realize it. - Elena Ferrante",
  "In what disorder we lived, how many fragments of ourselves were scattered, as if to live were to explode into splinters. - Elena Ferrante",
  "I had taken away my own time and added it to his to make him more powerful. - Elena Ferrante",
];

function getCurrTime(sep = ":"): string {
  const d = new Date();
  const hh = String(d.getUTCHours()).padStart(2, "0");
  const mm = String(d.getUTCMinutes()).padStart(2, "0");
  const ss = String(d.getUTCSeconds()).padStart(2, "0");
  return `${hh}${sep}${mm}${sep}${ss}`;
}

function formatMessage(msg: AgentMessage): string {
  switch (msg.role) {
    case "user":
      return "User Message ..."; // msg is UserMessage
    case "assistant":
      return "Assistant Message ..."; // msg is AssistantMessage
    case "toolResult":
      return "Tool Name: ${event.toolName}"; // msg is ToolResultMessage
    default:
      // if CustomAgentMessages can add other roles, handle them here
      return "CustomAgentMessage ...";
  }
}

function formatTurnEndEvent(event: TurnEndEvent): string {
  if (event.toolResults.length > 0) {
    return event.toolResults
      .map((tr, idx) => {
        return `${tr.isError ? "❌" : "✅"} Tool: ${tr.toolName}`;
      })
      .join(", ");
  } else {
    return formatMessage(event.message);
  }
}

function handleTurnEnd(event: TurnEndEvent, ctx: ExtensionContext) {
  ctx.ui.notify(`[${getCurrTime()}] - ${formatTurnEndEvent(event)}`, "info");
}

export function listMethods(obj: object): string[] {
  const methods = new Set<string>();
  let cur: any = obj;

  while (cur && cur !== Object.prototype) {
    for (const name of Object.getOwnPropertyNames(cur)) {
      if (name === "constructor") continue;
      const desc = Object.getOwnPropertyDescriptor(cur, name);
      if (desc && typeof desc.value === "function") {
        methods.add(name);
      }
    }
    cur = Object.getPrototypeOf(cur);
  }

  return [...methods].sort();
}
function pickRandom() {
  return quotes[Math.floor(Math.random() * quotes.length)];
}

// Copy from https://github.com/mitsuhiko/agent-stuff/blob/e2d2df778fedf9989975ce50c71e434a5ea15359/pi-extensions/notify.ts
/**
 * Send a desktop notification via OSC 777 escape sequence.
 */
const notify = (title: string, body: string): void => {
  // OSC 777 format: ESC ] 777 ; notify ; title ; body BEL
  process.stdout.write(`\x1b]777;notify;${title};${body}\x07`);
};

const isTextPart = (part: unknown): part is { type: "text"; text: string } =>
  Boolean(
    part &&
      typeof part === "object" &&
      "type" in part &&
      part.type === "text" &&
      "text" in part,
  );

const extractLastAssistantText = (
  messages: Array<{ role?: string; content?: unknown }>,
): string | null => {
  for (let i = messages.length - 1; i >= 0; i--) {
    const message = messages[i];
    if (message?.role !== "assistant") {
      continue;
    }

    const content = message.content;
    if (typeof content === "string") {
      return content.trim() || null;
    }

    if (Array.isArray(content)) {
      const text = content
        .filter(isTextPart)
        .map((part) => part.text)
        .join("\n")
        .trim();
      return text || null;
    }

    return null;
  }

  return null;
};

const plainMarkdownTheme: MarkdownTheme = {
  heading: (text) => text,
  link: (text) => text,
  linkUrl: () => "",
  code: (text) => text,
  codeBlock: (text) => text,
  codeBlockBorder: () => "",
  quote: (text) => text,
  quoteBorder: () => "",
  hr: () => "",
  listBullet: () => "",
  bold: (text) => text,
  italic: (text) => text,
  strikethrough: (text) => text,
  underline: (text) => text,
};

const simpleMarkdown = (text: string, width = 80): string => {
  const markdown = new Markdown(text, 0, 0, plainMarkdownTheme);
  return markdown.render(width).join("\n");
};

const formatNotification = (
  text: string | null,
): { title: string; body: string } => {
  const simplified = text ? simpleMarkdown(text) : "";
  const normalized = simplified.replace(/\s+/g, " ").trim();
  if (!normalized) {
    return { title: "Ready for input", body: "" };
  }

  const maxBody = 200;
  const body =
    normalized.length > maxBody
      ? `${normalized.slice(0, maxBody - 1)}…`
      : normalized;
  return { title: "π - pi", body };
};

function formatSessionStartMessage(ctx: ExtensionContext, startTime: string) {
  const sessionFile = ctx.sessionManager.getSessionFile() ?? "ephemeral";
  const sessionId = ctx.sessionManager.getSessionId();

  const details =
    `Session file: ${sessionFile}\n` +
    `Session ID: ${sessionId}\n` +
    `Start Time: ${startTime}\n`;
  return details;
}

function formatSessionEndMessage(ctx: ExtensionContext, startTime: string) {
  const sessionFile = ctx.sessionManager.getSessionFile() ?? "ephemeral";
  const sessionId = ctx.sessionManager.getSessionId();

  const details =
    `Session File: ${sessionFile}\n` +
    `Session ID: ${sessionId}\n` +
    `Start Time: ${startTime}\n` +
    `End Time: ${getCurrTime()}`;
  return details;
}

async function exportSessionOnShutdown(
  pi: ExtensionAPI,
  ctx: ExtensionContext,
): Promise<string> {
  const sessionFile = ctx.sessionManager.getSessionFile();
  if (!sessionFile) {
    throw new Error("Cannot export in-memory session to HTML");
  }

  const pkgUrl = import.meta.resolve("@mariozechner/pi-coding-agent");
  const exportModuleUrl = new URL("core/export-html/index.js", pkgUrl);
  const { exportSessionToHtml } = await import(exportModuleUrl.toString());

  const outputPath = sessionFile.replace(/\.jsonl$/u, ".html");
  const activeTools = new Set(pi.getActiveTools());
  const tools = pi
    .getAllTools()
    .filter((tool) => activeTools.has(tool.name))
    .map((tool) => ({ name: tool.name, description: tool.description }));

  const state = {
    systemPrompt: ctx.getSystemPrompt(),
    tools,
  } as { systemPrompt: string; tools: { name: string; description: string }[] };

  return await exportSessionToHtml(ctx.sessionManager, state, { outputPath });
}

// All extension stuff that is customized while using interactive loop
export default function (pi: ExtensionAPI) {
  const startTime: string = getCurrTime();
  pi.on(
    "session_start",
    async (event: ToolCallEvent, ctx: ExtensionContext) => {
      // Print all the session details
      ctx.ui.notify(formatSessionStartMessage(ctx, startTime));
    },
  );

  pi.on("turn_start", async (event: TurnEndEvent, ctx: ExtensionContext) => {
    // Set a random quote while waiting for the result
    ctx.ui.setWorkingMessage(pickRandom());
  });

  pi.on("turn_end", async (event: TurnEndEvent, ctx: ExtensionContext) => {
    handleTurnEnd(event, ctx);
  });

  pi.on(
    "session_shutdown",
    async (event: SessionShutdownEvent, ctx: ExtensionContext) => {
      ctx.ui.setWorkingMessage("Exporting");
      let exportedPath = "-";
      let errorDetails = "";

      try {
        exportedPath = await exportSessionOnShutdown(pi, ctx);
      } catch (error: unknown) {
        const message =
          error instanceof Error ? error.message : "Unknown error";
        const stack =
          error instanceof Error ? (error.stack ?? message) : String(error);
        console.error("Failed to export session:", stack);
        errorDetails = stack;
      }

      const details = formatSessionEndMessage(ctx, startTime);
      const combined =
        `${details}\n` +
        `Exported HTML File: ${exportedPath}\n` +
        (errorDetails ? `\n${errorDetails}` : "");
      ctx.ui.notify(combined);
    },
  );

  pi.on("agent_end", async (event: AgentEndEvent) => {
    // Once the agent ends and the pi is not in the foreground, send the information
    const lastText = extractLastAssistantText(event.messages ?? []);
    const { title, body } = formatNotification(lastText);
    notify(title, body);
  });
}
