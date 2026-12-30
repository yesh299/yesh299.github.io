import { FormEvent, useEffect, useRef, useState } from "react";
import {
  animate,
  AnimatePresence,
  motion,
  useMotionValue,
  useTransform,
} from "framer-motion";
import {
  HiPaperAirplane,
  HiRefresh,
  HiUser,
  HiX,
} from "react-icons/hi";
import { MdSmartToy } from "react-icons/md";
import {
  aboutText,
  certificates,
  experience,
  personalInfo,
  projects,
  skills,
} from "../data/portfolioData";

type ChatLink = {
  label: string;
  url: string;
};

type ProjectPreview = {
  title: string;
  description: string;
  liveUrl: string;
  githubUrl?: string | null;
};

type Message = {
  id: number;
  role: "assistant" | "user";
  text: string;
  links?: ChatLink[];
  projectPreviews?: ProjectPreview[];
  certificateLinks?: ChatLink[];
};

type Greeting = "welcome" | "help" | null;

const VISIT_COUNT_BASELINE = 100;

const getVisitCountStorageKey = () =>
  `portfolio-visits:${window.location.hostname || "yesh299.github.io"}`;

const readStoredVisitCount = () => {
  try {
    const storedCount = window.localStorage.getItem(getVisitCountStorageKey());
    if (storedCount === null) return VISIT_COUNT_BASELINE;

    const parsedCount = Number(storedCount);
    if (Number.isSafeInteger(parsedCount) && parsedCount >= VISIT_COUNT_BASELINE) {
      return parsedCount;
    }

    console.error("Stored portfolio visit count is invalid.");
  } catch (error) {
    console.error("Unable to read stored portfolio visit count.", error);
  }

  return VISIT_COUNT_BASELINE;
};

const initialMessage: Message = {
  id: 1,
  role: "assistant",
  text: "Hi! I’m Yesh’s portfolio assistant. Ask me about his skills, projects, experience, or how to get in touch.",
};

const AnimatedVisitorCount = ({ value }: { value: number }) => {
  const animatedValue = useMotionValue(value);
  const roundedValue = useTransform(animatedValue, Math.round);

  useEffect(() => {
    const difference = value - animatedValue.get();
    if (difference === 0) return;

    const duration =
      Math.min(2500, Math.max(400, Math.abs(difference) * 80)) / 1000;
    const controls = animate(animatedValue, value, {
      duration,
      ease: "easeInOut",
    });

    return () => controls.stop();
  }, [animatedValue, value]);

  return <motion.span className="tabular-nums">{roundedValue}</motion.span>;
};

const quickQuestions = [
  "What does Yesh do?",
  "Show me his projects",
  "Show certificates",
  "What are his skills?",
  "Tell me about experience",
  "Show his resume",
  "How can I contact him?",
  "What frontend tools does he use?",
  "What backend tools does he use?",
  "Show education details",
  "What services does he offer?",
  "Where is Yesh based?",
];

const isPdf = (url: string) => url.toLowerCase().endsWith(".pdf");

const getResponse = (question: string): Omit<Message, "id" | "role"> => {
  const normalized = question.toLowerCase();

  if (
    normalized.includes("contact") ||
    normalized.includes("hire") ||
    normalized.includes("email") ||
    normalized.includes("reach")
  ) {
    return {
      text: `You can reach Yesh at ${personalInfo.email}. He is based in ${personalInfo.location} and is open to discussing web development opportunities.`,
      links: [
        {
          label: "Send an email",
          url: `mailto:${personalInfo.email}?subject=Hello%20Yesh`,
        },
        { label: "Open contact section", url: "#contact" },
      ],
    };
  }

  if (
    normalized.includes("certificate") ||
    normalized.includes("certification") ||
    normalized.includes("training")
  ) {
    return {
      text: "Here are Yesh’s certificates and training achievements. Open any certificate to view it.",
      certificateLinks: certificates.map((certificate) => ({
        label: certificate.title,
        url: certificate.image,
      })),
    };
  }

  if (
    normalized.includes("experience") ||
    normalized.includes("internship") ||
    normalized.includes("job") ||
    normalized.includes("work")
  ) {
    return {
      text: `${experience.title} at ${experience.company}\n${experience.duration}\n\n${experience.content}`,
      links: [{ label: "Open experience section", url: "#experience" }],
    };
  }

  if (
    normalized.includes("education") ||
    normalized.includes("study") ||
    normalized.includes("degree")
  ) {
    return {
      text: "Yesh is pursuing a Bachelor of Computer Applications at Amity University Jharkhand. His current CGPA is 8.96. He scored 80.25% in 10th and 81.47% in 12th.",
      links: [{ label: "Open education section", url: "#education" }],
    };
  }

  if (
    normalized.includes("service") ||
    normalized.includes("offer") ||
    normalized.includes("provide")
  ) {
    return {
      text: "Yesh offers frontend development, responsive website development, React applications, REST API integration, and modern UI development.",
      links: [{ label: "View services", url: "#services" }],
    };
  }

  if (normalized.includes("based") || normalized.includes("location") || normalized.includes("where")) {
    return {
      text: `Yesh is based in ${personalInfo.location}.`,
      links: [{ label: "Contact Yesh", url: `mailto:${personalInfo.email}?subject=Hello%20Yesh` }],
    };
  }

  if (
    normalized.includes("frontend") ||
    normalized.includes("front end")
  ) {
    return {
      text: `Yesh’s frontend skills include ${skills.frontend.map((skill) => skill.name).join(", ")}.`,
      links: [{ label: "View skills", url: "#skills" }],
    };
  }

  if (normalized.includes("backend") || normalized.includes("back end")) {
    return {
      text: `Yesh’s backend skills include ${skills.backend.map((skill) => skill.name).join(", ")}. His database experience includes ${skills.database.map((skill) => skill.name).join(" and ")}.`,
      links: [{ label: "View skills", url: "#skills" }],
    };
  }

  if (
    normalized.includes("skill") ||
    normalized.includes("technology") ||
    normalized.includes("tech stack") ||
    normalized.includes("know")
  ) {
    const frontend = skills.frontend.map((skill) => skill.name).join(", ");
    const backend = skills.backend.map((skill) => skill.name).join(", ");
    return {
      text: `Yesh works with ${frontend} on the frontend and ${backend} on the backend. He is also learning Next.js, AI Agents, and MCP.`,
      links: [{ label: "View all skills", url: "#skills" }],
    };
  }

  if (
    normalized.includes("project") ||
    normalized.includes("built") ||
    normalized.includes("portfolio")
  ) {
    return {
      text: "Here are Yesh’s featured projects. Open a live demo or an available GitHub profile link.",
      projectPreviews: projects.map((project) => ({
        title: project.title,
        description: project.description,
        liveUrl: project.liveUrl,
        githubUrl: project.githubUrl,
      })),
    };
  }

  if (
    normalized.includes("about") ||
    normalized.includes("who") ||
    normalized.includes("background") ||
    normalized.includes("do")
  ) {
    return {
      text: aboutText,
      links: [{ label: "Read about Yesh", url: "#about" }],
    };
  }

  if (normalized.includes("resume") || normalized.includes("cv")) {
    return {
      text: "You can view Yesh’s resume from the About section, or contact him directly for more information.",
      links: [
        { label: "Open About section", url: "#about" },
        {
          label: "Contact Yesh",
          url: `mailto:${personalInfo.email}?subject=Resume%20request`,
        },
      ],
    };
  }

  return {
    text: "I can show Yesh’s projects with links, experience, certificates, skills, resume details, or contact options. Try asking “show projects”, “show certificates”, or “how can I contact him?”",
  };
};

const Chatbot = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [input, setInput] = useState("");
  const [visitCount, setVisitCount] = useState(readStoredVisitCount);
  const [messages, setMessages] = useState<Message[]>([initialMessage]);
  const [selectedCertificate, setSelectedCertificate] = useState<ChatLink | null>(
    null,
  );
  const [greeting, setGreeting] = useState<Greeting>(null);
  const [isFooterVisible, setIsFooterVisible] = useState(false);
  const chatbotRef = useRef<HTMLDivElement>(null);
  const messagesEndRef = useRef<HTMLDivElement>(null);
  const hasTrackedVisit = useRef(false);

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages]);

  useEffect(() => {
    const footer = document.querySelector("footer");
    if (!footer) return;

    const observer = new IntersectionObserver(([entry]) => {
      setIsFooterVisible(entry.isIntersecting);
    });
    observer.observe(footer);

    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    const countVisit = !hasTrackedVisit.current;
    hasTrackedVisit.current = true;

    const namespace = window.location.hostname || "yesh299.github.io";
    const counterUrl = "https://abacus.jasoncameron.dev";
    const updateVisitCount = async (countVisit: boolean) => {
      const endpoint = countVisit ? "hit" : "get";

      try {
        const response = await fetch(
          `${counterUrl}/${endpoint}/${namespace}/portfolio-visits`,
        );
        if (!response.ok) {
          throw new Error(`Counter request failed with status ${response.status}`);
        }

        const result: unknown = await response.json();
        if (
          typeof result !== "object" ||
          result === null ||
          !("value" in result) ||
          typeof result.value !== "number"
        ) {
          throw new Error("Counter API returned an invalid response");
        }

        const nextVisitCount = result.value + VISIT_COUNT_BASELINE - 1;
        try {
          window.localStorage.setItem(
            getVisitCountStorageKey(),
            String(nextVisitCount),
          );
        } catch (error) {
          console.error("Unable to save portfolio visit count.", error);
        }
        setVisitCount(nextVisitCount);
      } catch (error) {
        console.error("Unable to update portfolio visit count.", error);
      }
    };

    if (countVisit) void updateVisitCount(true);
    const refreshInterval = window.setInterval(() => {
      void updateVisitCount(false);
    }, 30_000);

    return () => window.clearInterval(refreshInterval);
  }, []);

  useEffect(() => {
    if (!selectedCertificate) return;

    const timer = window.setTimeout(() => {
      setSelectedCertificate(null);
    }, 3000);

    return () => window.clearTimeout(timer);
  }, [selectedCertificate]);

  useEffect(() => {
    if (!isOpen) return;

    const handleOutsideClick = (event: PointerEvent) => {
      if (
        chatbotRef.current &&
        !chatbotRef.current.contains(event.target as Node)
      ) {
        setIsOpen(false);
        resetChat();
      }
    };

    document.addEventListener("pointerdown", handleOutsideClick);
    return () => document.removeEventListener("pointerdown", handleOutsideClick);
  }, [isOpen]);

  useEffect(() => {
    let timer: number;
    let cancelled = false;

    const wait = (duration: number, callback: () => void) => {
      timer = window.setTimeout(() => {
        if (!cancelled) callback();
      }, duration);
    };

    const runGreetingCycle = () => {
      wait(5000, () => {
        if (isOpen) {
          runGreetingCycle();
          return;
        }

        setGreeting("welcome");
        wait(4000, () => {
          setGreeting(null);
          wait(5000, () => {
            if (isOpen) {
              runGreetingCycle();
              return;
            }

            setGreeting("help");
            wait(3000, () => {
              setGreeting(null);
              runGreetingCycle();
            });
          });
        });
      });
    };

    runGreetingCycle();
    return () => {
      cancelled = true;
      window.clearTimeout(timer);
    };
  }, [isOpen]);

  const sendMessage = (text: string) => {
    const trimmedText = text.trim();
    if (!trimmedText) return;

    const response = getResponse(trimmedText);
    setMessages((currentMessages) => [
      ...currentMessages,
      { id: Date.now(), role: "user", text: trimmedText },
      { id: Date.now() + 1, role: "assistant", ...response },
    ]);
    setInput("");
  };

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    sendMessage(input);
  };

  const resetChat = () => {
    setMessages([initialMessage]);
    setInput("");
  };

  const closeChat = () => {
    setIsOpen(false);
    resetChat();
  };

  return (
    <div
      ref={chatbotRef}
      className="fixed bottom-4 left-3 right-3 z-[9998] sm:bottom-6 sm:left-auto sm:right-6"
    >
      <AnimatePresence>
        {isOpen && (
          <motion.section
            initial={{ opacity: 0, y: 20, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 20, scale: 0.95 }}
            transition={{ duration: 0.2 }}
            className="chatbot-shell mb-3 ml-auto flex h-[min(400px,calc(100svh-8rem))] w-full max-w-[270px] flex-col overflow-hidden rounded-[1.35rem] border border-rose-100 bg-white/95 shadow-2xl shadow-red-950/20 backdrop-blur-xl sm:h-[370px] sm:w-[270px]"
            aria-label="Portfolio assistant"
          >
            <header className="chatbot-header flex items-center justify-between border-b border-white/10 bg-gradient-to-r from-rose-500/25 via-red-500/15 to-orange-400/10 px-3 py-3">
              <div className="flex min-w-0 items-center gap-3">
                <div className="chatbot-brand-icon relative flex h-8 w-8 items-center justify-center rounded-full bg-white text-rose-700 shadow-md">
                  <MdSmartToy className="h-3.5 w-3.5" />
                  <span className="absolute -bottom-0.5 -right-0.5 h-2.5 w-2.5 rounded-full border-2 border-[#151b30] bg-emerald-400" />
                </div>
                <div className="min-w-0">
                  <h2 className="text-[15px] font-bold leading-5 tracking-tight text-white">Yesh’s Assistant</h2>
                  <p className="mt-0.5 hidden text-[11px] font-medium leading-[1.25] text-white/85 min-[360px]:block">
                    Ask me anything about Yesh
                  </p>
                </div>
              </div>
              <div className="flex items-center gap-1">
                <button
                  type="button"
                  onClick={resetChat}
                  className="rounded-lg p-1.5 text-white/80 transition-colors hover:bg-white/15 hover:text-white"
                  aria-label="Reset chat"
                  title="Reset chat"
                >
                  <HiRefresh className="h-4 w-4" />
                </button>
                <button
                  type="button"
                  onClick={closeChat}
                  className="rounded-lg p-1.5 text-white/80 transition-colors hover:bg-white/15 hover:text-white"
                  aria-label="Close chat"
                >
                  <HiX className="h-5 w-5" />
                </button>
              </div>
            </header>

            <div className="chatbot-body flex-1 space-y-3 overflow-y-auto p-3.5">
              {messages.map((message) => (
                <div
                  key={message.id}
                  className={`flex items-end gap-2 ${
                    message.role === "user" ? "justify-end" : "justify-start"
                  }`}
                >
                  {message.role === "assistant" && (
                    <div                     className="chatbot-assistant-icon flex h-6 w-6 shrink-0 items-center justify-center rounded-lg bg-rose-500/15 text-rose-600">
                      <MdSmartToy className="h-3.5 w-3.5" />
                    </div>
                  )}
                  <div
                    className={`chatbot-message ${
                      message.role === "user" ? "chatbot-user-message" : "chatbot-assistant-message"
                    } max-w-[92%] rounded-2xl px-3 py-2.5 text-sm leading-relaxed sm:max-w-[82%] sm:px-3.5 ${
                      message.role === "user"
                        ? "rounded-br-md bg-gradient-to-r from-red-500 to-rose-700 text-white shadow-md shadow-red-950/20"
                        : "rounded-bl-md border border-white/5 bg-white/[0.07] text-gray-200"
                    }`}
                  >
                    <p className="whitespace-pre-line">{message.text}</p>
                    {message.projectPreviews && (
                      <div className="mt-3 space-y-2.5">
                        {message.projectPreviews.map((project) => (
                          <article
                            key={project.title}
                            className="chatbot-project-card rounded-xl border border-white/10 bg-black/15 p-2.5"
                          >
                            <h3 className="text-xs font-bold text-white">{project.title}</h3>
                            <p className="chatbot-project-description mt-1 text-[11px] leading-relaxed text-gray-400">
                              {project.description}
                            </p>
                            <div className="mt-2 flex gap-2">
                              <a
                                href={project.liveUrl}
                                target="_blank"
                                rel="noreferrer"
                                onClick={closeChat}
                                className="rounded-full bg-red-600/90 px-2.5 py-1 text-[10px] font-semibold text-white hover:bg-red-700"
                              >
                                Live demo
                              </a>
                              {project.githubUrl && (
                                <a
                                  href={project.githubUrl}
                                  target="_blank"
                                  rel="noreferrer"
                                  onClick={closeChat}
                                  className="rounded-full border border-white/15 px-2.5 py-1 text-[10px] font-semibold text-gray-200 hover:bg-white/10"
                                >
                                  GitHub
                                </a>
                              )}
                            </div>
                          </article>
                        ))}
                      </div>
                    )}
                    {message.links && (
                      <div className="mt-3 flex flex-wrap gap-1.5">
                        {message.links.map((link) => (
                          <a
                            key={link.label}
                            href={link.url}
                            onClick={closeChat}
                            className="rounded-full border border-rose-300/50 bg-rose-50 px-2.5 py-1.5 text-[10px] font-semibold text-rose-800 hover:bg-rose-100"
                          >
                            {link.label}
                          </a>
                        ))}
                      </div>
                    )}
                    {message.certificateLinks && (
                      <div className="mt-3 grid grid-cols-1 gap-1.5">
                        {message.certificateLinks.map((link) => (
                          <a
                            key={link.label}
                            href={link.url}
                            onClick={(event) => {
                              event.preventDefault();
                              closeChat();
                              setSelectedCertificate(link);
                            }}
                            className="truncate rounded-lg border border-rose-200 bg-rose-50 px-2.5 py-2 text-[10px] text-rose-800 hover:bg-rose-100"
                          >
                            View {link.label}
                          </a>
                        ))}
                      </div>
                    )}
                  </div>
                  {message.role === "user" && (
                    <div className="flex h-6 w-6 shrink-0 items-center justify-center rounded-lg bg-white/10 text-gray-300">
                      <HiUser className="h-3 w-3" />
                    </div>
                  )}
                </div>
              ))}
              <div ref={messagesEndRef} />
            </div>

            <div className="chatbot-quick-questions flex max-h-24 flex-wrap gap-1.5 overflow-y-auto px-3.5 pb-3">
              {quickQuestions.map((question) => (
                <button
                  key={question}
                  type="button"
                  onClick={() => sendMessage(question)}
                  className="chatbot-question rounded-full border border-rose-200 bg-rose-50 px-2.5 py-1.5 text-[11px] text-rose-800 transition-colors hover:border-rose-300 hover:bg-rose-100"
                >
                  {question}
                </button>
              ))}
            </div>

            <form
              onSubmit={handleSubmit}
              className="chatbot-form flex gap-2 border-t border-white/10 p-3"
            >
              <input
                value={input}
                onChange={(event) => setInput(event.target.value)}
                placeholder="Ask about Yesh..."
                aria-label="Message the portfolio assistant"
                className="chatbot-input min-w-0 flex-1 rounded-xl border border-white/10 bg-white/5 px-3 py-2.5 text-base outline-none placeholder:text-gray-500 focus:border-rose-400 sm:text-sm"
              />
              <button
                type="submit"
                disabled={!input.trim()}
                className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-gradient-to-r from-red-500 to-rose-700 text-white transition-transform hover:scale-105 disabled:cursor-not-allowed disabled:opacity-40"
                aria-label="Send message"
              >
                <HiPaperAirplane className="h-4 w-4" />
              </button>
            </form>
          </motion.section>
        )}
      </AnimatePresence>

      <AnimatePresence>
        {selectedCertificate && (
          <motion.div
            className="fixed inset-0 z-[10000] flex items-center justify-center bg-black/80 p-2 backdrop-blur-sm sm:backdrop-blur-[2px] sm:p-4"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setSelectedCertificate(null)}
            role="dialog"
            aria-label={`${selectedCertificate.label} preview`}
          >
            <motion.div
              className="chatbot-certificate-modal relative max-h-[90svh] w-full max-w-3xl overflow-hidden rounded-2xl border border-white/15 bg-[#10172b] p-1.5 shadow-2xl sm:max-h-[85vh] sm:p-2"
              initial={{ scale: 0.94, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.94, opacity: 0 }}
              onClick={(event) => event.stopPropagation()}
            >
              <p className="px-3 py-2 text-center text-sm font-semibold text-white">
                {selectedCertificate.label}
              </p>
              <div className="flex max-h-[75vh] min-h-40 items-center justify-center overflow-auto rounded-xl bg-black/30">
                {isPdf(selectedCertificate.url) ? (
                  <iframe
                    src={selectedCertificate.url}
                    title={selectedCertificate.label}
                    className="h-[72svh] w-full bg-white sm:h-[70vh]"
                  />
                ) : (
                  <img
                    src={selectedCertificate.url}
                    alt={selectedCertificate.label}
                    className="max-h-[76svh] max-w-full object-contain sm:max-h-[70vh]"
                  />
                )}
              </div>
              <p className="py-2 text-center text-[10px] text-gray-400">
                Closes automatically in 3 seconds · click outside to close
              </p>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      <AnimatePresence>
        {!isOpen && greeting && !isFooterVisible && (
          <motion.div
            initial={{ opacity: 0, y: 8, scale: 0.9 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 8, scale: 0.9 }}
            className="chatbot-greeting absolute bottom-[calc(100%+0.75rem)] right-0 w-[min(200px,calc(100vw-2rem))] rounded-2xl border border-rose-200 bg-white px-2.5 py-2 text-[11px] font-semibold text-rose-950 shadow-xl shadow-red-950/20"
            role="status"
          >
            <span className="absolute -bottom-1.5 right-4 h-3.5 w-3.5 rotate-45 border-b border-r border-rose-200 bg-white" />
            <div className="relative flex items-center gap-2">
              <span className="flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-rose-100 text-rose-700">
                <MdSmartToy className="h-3 w-3" />
              </span>
              <span>
                {greeting === "welcome"
                  ? "Welcome to Yesh Thakur Portfolio!"
                  : "May I help you?"}
              </span>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      <div
        className="portfolio-visit-count fixed bottom-4 left-3 z-[9998] flex h-10 items-center gap-2 rounded-full border border-rose-200 bg-white/95 px-3.5 text-xs font-semibold text-rose-800 shadow-md shadow-rose-950/10 backdrop-blur sm:bottom-6 sm:left-6"
        aria-label={`Portfolio users: ${visitCount}`}
        title="Portfolio users"
        role="status"
      >
        <span className="relative flex h-3 w-3 items-center justify-center" aria-hidden="true">
          <span className="absolute h-full w-full animate-ping rounded-full bg-emerald-400 opacity-75" />
          <span className="relative h-2 w-2 rounded-full bg-emerald-500" />
        </span>
        <span>Users</span>
        <AnimatedVisitorCount value={visitCount} />
      </div>
      <div className="flex items-center justify-end">
        <motion.button
          type="button"
          onClick={() => (isOpen ? closeChat() : setIsOpen(true))}
          whileHover={{ scale: 1.06 }}
          whileTap={{ scale: 0.94 }}
          className="chatbot-launcher relative flex h-12 w-12 items-center justify-center rounded-full border border-rose-300 bg-gradient-to-br from-red-500 to-rose-700 text-white shadow-lg shadow-red-300/60"
          aria-label={isOpen ? "Close portfolio assistant" : "Open portfolio assistant"}
        >
          <span
            className="absolute inset-0 z-0 animate-ping rounded-full border-2 border-rose-200/70"
            aria-hidden="true"
          />
          <MdSmartToy className="chatbot-launcher-icon relative z-10 h-[18px] w-[18px]" />
          <span
            className="absolute right-0 top-0 z-20 flex h-3 w-3 items-center justify-center"
            aria-hidden="true"
          >
            <span className="absolute h-full w-full animate-ping rounded-full bg-emerald-400 opacity-75" />
            <span className="chatbot-online-dot relative h-2.5 w-2.5 rounded-full border-2 border-white bg-emerald-500" />
          </span>
        </motion.button>
      </div>
    </div>
  );
};

export default Chatbot;
