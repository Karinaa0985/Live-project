import React, { useEffect, useRef, useState } from "react";
import DisplayCard from "../components/DisplayCard";
import QueueList from "../components/QueueList";
import { useQueue } from "../context/QueueContext";

export default function DigitalDisplay() {
  const { tickets } = useQueue();
  const [current, setCurrent] = useState(null);
  const audioRef = useRef(null);

  // Track already announced tokens
  const [announcedTokens, setAnnouncedTokens] = useState(new Set());

  // Voice queue system for sequential announcements
  const voiceQueueRef = useRef([]);
  const isSpeakingRef = useRef(false);

  // Function to process queued speech sequentially
  const processQueue = () => {
    if (isSpeakingRef.current) return;

    const nextSpeech = voiceQueueRef.current.shift();
    if (!nextSpeech) return;

    isSpeakingRef.current = true;

    const message = new SpeechSynthesisUtterance(nextSpeech);
    message.lang = "en-IN";
    message.rate = 0.9;

    message.onend = () => {
      isSpeakingRef.current = false;
      processQueue(); // Continue to next message
    };

    speechSynthesis.speak(message);
  };

  useEffect(() => {
    // 1️⃣ Determine who should appear as NOW SERVING
    const inService = tickets.find((t) => t.status === "in_service");
    const called = tickets.find((t) => t.status === "called");
    const next =
      inService || called || tickets.find((t) => t.status === "waiting");

    if (next && (!current || next.token !== current.token)) {
      setCurrent(next);
    }

    // 2️⃣ Find all patients that need announcement
    const active = tickets.filter(
      (t) => t.status === "called" || t.status === "in_service"
    );

    active.forEach((patient) => {
      if (!announcedTokens.has(patient.token)) {
        // Play beep for every newly called patient
        if (audioRef.current) {
          try {
            audioRef.current.currentTime = 0;
            audioRef.current.play();
          } catch (e) {
            console.log("Autoplay blocked:", e);
          }
        }

        // Add voice announcement to queue
        const speechText = `Token ${patient.token.replace(
          /A/,
          "A "
        )} go to counter ${patient.counter_id || 1}`;

        voiceQueueRef.current.push(speechText);
        processQueue();

        // Mark token as announced
        setAnnouncedTokens((prev) => {
          const updated = new Set(prev);
          updated.add(patient.token);
          return updated;
        });
      }
    });
  }, [tickets]);

  return (
    <div className="min-h-screen p-6 flex flex-col items-center justify-start">
      <div className="w-full max-w-6xl bg-white rounded-2xl p-6 shadow-lg">
        <div className="flex flex-col items-center">
          <div className="w-full flex justify-center">
            <div className="w-full sm:w-3/4">
              <DisplayCard
                token={current?.token}
                counter={current?.counter_id}
              />
            </div>
          </div>

          <QueueList
            tickets={tickets.filter((t) => t.status !== "completed")}
          />
        </div>
      </div>

      {/* Audio for beep */}
      <audio
        ref={audioRef}
        src="/src/assets/sounds/call-alert.mp3"
        preload="auto"
      />
    </div>
  );
}
