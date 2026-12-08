import Footer from "@/components/Footer";
import Signup from "@/components/Signup";
import Link from "next/link";
import styles from "./Home.module.css";

export default function Home() {
  return (
    <div className={styles.page} data-pagefind-ignore>
      <main className={styles.main}>
        <h1 className={styles.h1}>
          <span>dot com et al.</span>
          <span>The Secret Life of Internet Domains</span>
        </h1>
        <p className={styles.separator}>***</p>
        <p>
          The story of internet domains might seem narrow—as narrow as your
          browser’s address bar. But there’s a whole world embedded in those
          little URLs. The tiny island nation of Anguilla earns half its
          national revenue{" "}
          <Link href="/archive/anguilla">selling .ai domains</Link>. Domain
          investors—“domainers”—make millions{" "}
          <Link href="/archive/going-once-going-twice">flipping domains</Link>,
          like sex.com ($13 million) and shop.com ($99 million). And sometimes,
          digital land disappears, like when Yugoslavia split and{" "}
          <Link href="/archive/eminent-domains">.yu vanished</Link>. There are
          now over a thousand top-level domains—the part to the right of the
          dot—like .net and .nyc, .porn and .pizza, .gay and .google. Who
          creates these? And{" "}
          <a href="https://www.wired.com/story/icann-top-level-domains-meow/">
            who makes the rules
          </a>
          ?
        </p>
        <p>
          <em>dot com et al.</em> is programmer-writer{" "}
          <a href="https://petemillspaugh.com">Pete Millspaugh</a>’s debut book,
          exploring the art, money, politics, and technology of domains. Pete’s
          writing has been published{" "}
          <a href="https://www.wired.com/author/pete-millspaugh/">
            in WIRED magazine
          </a>
          , and—well, I’ll just break the fourth wall here—you can follow along
          by email newsletter as I write the book! Sign up here:
        </p>
        <Signup />
      </main>
      <Footer />
    </div>
  );
}
