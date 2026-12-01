import { useState } from "react";
import { Copy, LockKeyhole, RotateCcw, ShieldCheck, Smile } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { toast } from "sonner";
import SideMenu from "@/components/SideMenu";
import AdBanner from "@/components/AdBanner";
import { decodeEmojiText, EMOJI_PALETTES, encodeTextWithEmojis, type EmojiPaletteId } from "@/lib/emojiCodec";

type ConversionMode = "encode" | "decode";

const EmojiTextTool = () => {
  const [mode, setMode] = useState<ConversionMode>("encode");
  const [paletteId, setPaletteId] = useState<EmojiPaletteId>("colors");
  const [sourceText, setSourceText] = useState("");
  const [resultText, setResultText] = useState("");

  const convertText = () => {
    try {
      const converted = mode === "encode"
        ? encodeTextWithEmojis(sourceText, paletteId)
        : decodeEmojiText(sourceText);

      setResultText(converted);
      toast.success(mode === "encode" ? "इमोजी कोड तैयार है।" : "संदेश पढ़ लिया गया।");
    } catch (error) {
      toast.error(error instanceof Error ? error.message : "संदेश बदल नहीं पाया।");
    }
  };

  const copyResult = async () => {
    if (!resultText) return;

    try {
      await navigator.clipboard.writeText(resultText);
      toast.success("कॉपी हो गया।");
    } catch {
      toast.error("कॉपी नहीं हो पाया। परिणाम को चुनकर कॉपी करें।");
    }
  };

  const clearTool = () => {
    setSourceText("");
    setResultText("");
  };

  return (
    <div className="min-h-screen bg-background">
      <SideMenu />

      <header className="border-b border-border bg-card/70">
        <div className="mx-auto max-w-4xl px-4 pb-7 pt-20 text-center">
          <div className="mb-3 inline-flex h-12 w-12 items-center justify-center rounded-full bg-primary/10 text-3xl" aria-hidden="true">
            😀
          </div>
          <h1 className="hindi-text text-2xl font-bold text-foreground sm:text-3xl">
            इमोजी टेक्स्ट कन्वर्टर
          </h1>
          <p className="hindi-text mt-2 text-muted-foreground">
            अपना संदेश इमोजी कोड में बदलें और इसी टूल से वापस पढ़ें।
          </p>
        </div>
      </header>

      <main className="mx-auto max-w-4xl space-y-6 px-4 py-6">
        <AdBanner />

        <section className="space-y-6 rounded-lg border border-border bg-card p-4 shadow-sm sm:p-6" aria-label="इमोजी टेक्स्ट कन्वर्टर">
          <div className="space-y-3">
            <Label className="hindi-text text-base font-semibold">कौन-सा काम करना है?</Label>
            <div className="flex flex-wrap gap-2" role="group" aria-label="बदलने का तरीका चुनें">
              <Button
                type="button"
                variant={mode === "encode" ? "default" : "outline"}
                onClick={() => setMode("encode")}
                aria-pressed={mode === "encode"}
                className="hindi-text"
              >
                <Smile className="mr-2 h-4 w-4" />
                Text से Emoji
              </Button>
              <Button
                type="button"
                variant={mode === "decode" ? "default" : "outline"}
                onClick={() => setMode("decode")}
                aria-pressed={mode === "decode"}
                className="hindi-text"
              >
                <LockKeyhole className="mr-2 h-4 w-4" />
                Emoji से Text
              </Button>
            </div>
          </div>

          {mode === "encode" && (
            <div className="space-y-3">
              <Label className="hindi-text text-base font-semibold">इमोजी शैली</Label>
              <div className="flex flex-wrap gap-2" role="group" aria-label="इमोजी शैली चुनें">
                {EMOJI_PALETTES.map((palette) => (
                  <Button
                    key={palette.id}
                    type="button"
                    variant={paletteId === palette.id ? "secondary" : "outline"}
                    onClick={() => setPaletteId(palette.id)}
                    aria-pressed={paletteId === palette.id}
                    className="hindi-text"
                  >
                    <span className="mr-2 text-lg" aria-hidden="true">{palette.symbols[0]}</span>
                    {palette.label}
                  </Button>
                ))}
              </div>
            </div>
          )}

          <div className="space-y-2">
            <Label htmlFor="emoji-source" className="hindi-text text-base font-semibold">
              {mode === "encode" ? "अपना संदेश लिखें" : "इमोजी कोड यहाँ डालें"}
            </Label>
            <Textarea
              id="emoji-source"
              value={sourceText}
              onChange={(event) => setSourceText(event.target.value)}
              placeholder={mode === "encode" ? "यहाँ अपना संदेश लिखें…" : "🔐 से शुरू होने वाला emoji code यहाँ paste करें…"}
              className="min-h-36 resize-y bg-background text-base"
              aria-describedby="emoji-input-note"
            />
            <p id="emoji-input-note" className="hindi-text text-sm text-muted-foreground">
              {mode === "encode" ? "हिंदी, English, emoji और line breaks काम करते हैं।" : "कोड बनाते समय चुनी गई emoji शैली अपने-आप पहचानी जाएगी।"}
            </p>
          </div>

          <div className="flex flex-col gap-2 sm:flex-row">
            <Button type="button" onClick={convertText} className="hindi-text sm:flex-1">
              {mode === "encode" ? <Smile className="mr-2 h-4 w-4" /> : <LockKeyhole className="mr-2 h-4 w-4" />}
              {mode === "encode" ? "इमोजी कोड बनाएँ" : "Text वापस पढ़ें"}
            </Button>
            <Button type="button" variant="outline" onClick={clearTool} className="hindi-text">
              <RotateCcw className="mr-2 h-4 w-4" />
              साफ़ करें
            </Button>
          </div>

          {resultText && (
            <div className="space-y-3 border-t border-border pt-5">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <Label htmlFor="emoji-result" className="hindi-text text-base font-semibold">
                  {mode === "encode" ? "आपका Emoji Code" : "आपका संदेश"}
                </Label>
                <Button type="button" variant="outline" size="sm" onClick={copyResult} className="hindi-text">
                  <Copy className="mr-2 h-4 w-4" />
                  कॉपी करें
                </Button>
              </div>
              <Textarea
                id="emoji-result"
                readOnly
                value={resultText}
                className={`min-h-36 resize-y bg-background ${mode === "encode" ? "text-xl leading-relaxed" : "text-base"}`}
              />
            </div>
          )}
        </section>

        <div className="flex gap-3 rounded-lg border border-border bg-secondary/40 p-4">
          <ShieldCheck className="mt-0.5 h-5 w-5 shrink-0 text-primary" aria-hidden="true" />
          <p className="hindi-text text-sm leading-relaxed text-muted-foreground">
            आपका संदेश इसी ब्राउज़र में बदला जाता है। यह emoji code encryption नहीं है—पासवर्ड या निजी जानकारी छिपाने के लिए इसका उपयोग न करें।
          </p>
        </div>

        <AdBanner />
      </main>
    </div>
  );
};

export default EmojiTextTool;