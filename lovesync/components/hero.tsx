import { ArrowUpRight, CirclePlay, LayoutDashboard } from "lucide-react";
import Link from "next/link";
import { Badge } from "@/components/ui/badge";
import { getReleases } from "@/lib/github";
import Squares from "@/components/Squares";
import ActionButton from "./action-button";
import { createClient } from "@/utils/supabase/server";
import { HeroMotion } from "@/components/landing/hero-motion";

export default async function Hero() {
    const releases = await getReleases();
    const latestRelease = releases.length > 0 ? releases[0] : null;
    const versionLabel = latestRelease?.tag_name || "Nová verze";

    const supabase = await createClient();
    const {
        data: { user },
    } = await supabase.auth.getUser();

    return (
        <HeroMotion className="relative flex justify-center items-center bg-background px-6 w-full min-h-screen overflow-hidden">
            <div className="absolute inset-0 size-full">
                <Squares
                    direction="diagonal"
                    speed={0.2}
                    squareSize={40}
                    borderColor="--muted"
                    hoverFillColor="#fce7f3"
                />
            </div>

            <div className="z-10 relative max-w-3xl text-center">
                <Badge
                    asChild
                    data-hero="badge"
                    className="backdrop-blur-[10px] py-1 border-border rounded-full cursor-pointer"
                    variant="outline"
                >
                    <Link href="/changelog">
                        Právě vyšla{" "}
                        <span className="mx-1 font-bold">{versionLabel}</span>
                        <ArrowUpRight className="ml-1 size-4" />
                    </Link>
                </Badge>

                <h1
                    data-hero="title"
                    className="bg-clip-text bg-linear-to-b from-foreground mt-6 p-2 font-semibold text-transparent text-5xl md:text-6xl lg:text-7xl md:leading-[1.2] tracking-tighter to-accent-foreground"
                >
                    LoveSync
                </h1>

                <p
                    data-hero="subtitle"
                    className="mt-6 px-4 md:px-8 py-4 text-foreground md:text-xl"
                >
                    Plánujte společně, žijte lépe. Aplikace pro páry, která
                    sjednocuje sdílený kalendář, plány a vzpomínky na jedno
                    místo.
                </p>

                <div
                    data-hero="cta"
                    className="flex sm:flex-row flex-col justify-center items-center gap-3 sm:gap-4 mx-auto mt-10 w-full"
                >
                    {user ? (
                        <ActionButton
                            asChild
                            size="lg"
                            className="bg-secondary-foreground dark:bg-primary px-6 rounded-full w-full sm:w-auto text-base"
                        >
                            <Link href="/dashboard">
                                <LayoutDashboard className="size-4" />
                                Přejít do aplikace
                            </Link>
                        </ActionButton>
                    ) : (
                        <ActionButton
                            asChild
                            size="lg"
                            className="bg-secondary-foreground px-6 rounded-full w-full sm:w-auto text-base"
                        >
                            <Link href="/register">
                                Začít zdarma <ArrowUpRight className="size-5" />
                            </Link>
                        </ActionButton>
                    )}

                    <ActionButton
                        asChild
                        size="lg"
                        variant="outline"
                        className="group bg-background/70 hover:bg-background shadow-none backdrop-blur-sm px-6 border border-border border-solid rounded-full w-full sm:w-auto text-foreground text-base"
                    >
                        <Link href="/changelog">
                            <CirclePlay className="size-5 group-hover:text-secondary transition-colors" />
                            <span className="group-hover:text-secondary transition-colors">
                                Co je nového
                            </span>
                        </Link>
                    </ActionButton>
                </div>
            </div>
        </HeroMotion>
    );
}
