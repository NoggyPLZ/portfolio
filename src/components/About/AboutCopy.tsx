import { ArrowUpRight, Download } from "lucide-react";
import { Link } from "react-router";

export default function AboutCopy() {
  return (
    <div className="p-8 flex lg:flex-row flex-col gap-8 md:pt-30 md:pb-15 pt-15 bg-darkgray-500">
      <div className="lg:basis-1/2 text-left basis-full order-2 lg:order-1">
        <div className="lg:max-w-[800px] xl:max-w-full ml-auto text-xl/10">
          <p className="text-palegray-500  md:text-2xl/12 border-b-1 border-b-darkgray-500 pb-10 md:mb-5">
            Art Director, graphic designer, and full-stack developer with years
            of brand and digital work out of Nashville. 250+ websites, web apps,
            and campaigns shipped for brands like Crunchyroll, Tractor Supply,
            Ryman Hospitality Properties, and Rite Aid. Directed design teams
            while working alongside a creative director and partner agencies, so
            equally comfortable giving direction or taking it.
          </p>
          <h3 className="text-palered-500 text-5xl md:text-6xl font-bigger uppercase">
            Rare design-to-code capability
          </h3>
          <p className="text-palegray-500  md:text-2xl/12 border-b-1 border-b-darkgray-500 pb-10 xl:pb-2 md:mb-5">
            I direct the work and ship it, so intent survives implementation.
            Moved from html/css + flash &#62; responsive css &#62;
            JavaScript/JQuery &#62; React.js/Next.js and Typescript. A digital
            chimera combing a designer's eye with full-stack development.
          </p>
          <p className="text-palegray-500  md:text-2xl/12 border-b-1 border-b-darkgray-500 pb-10 md:mb-5">
            When I'm not designing and coding, I love jumping into Warhammer 40k
            novels. I am an avid fighting game player and competitor and have
            competed across the US for over 10 years.
          </p>
          <div className="flex flex-col md:flex-row gap-4 justify-start pb-10">
            <a
              href={"docs/Brett_Hicks_ArtDirector_Resume.pdf"}
              target="_blank"
              className={`text-xl font-bold uppercase flex flex-row gap-2 max-w-[300px] h-40 bg-palegray-500 text-darkgray-500 p-10 rounded-2xl hover:bg-palered-500 hover:text-palegray-500 `}
              rel="noopener noreferrer"
            >
              See my Resume <Download size={30} strokeWidth={3} />
            </a>
            <Link
              to={"https://github.com/NoggyPLZ"}
              target="_blank"
              className={`text-xl font-bold uppercase flex flex-row gap-2 max-w-[300px] h-40 bg-palegray-500 text-darkgray-500 p-10 rounded-2xl hover:bg-palered-500 hover:text-palegray-500 `}
            >
              Visit My Github <ArrowUpRight size={30} strokeWidth={3} />
            </Link>
          </div>
        </div>
      </div>
      <div className="lg:basis-1/2 basis-full order-1 lg:order-2 ">
        <div className="lg:h-full w-full mx-auto md:ml-0">
          <img
            src="images/picture-of-brett.webp"
            className="mx-auto rounded-2xl w-full xl:max-w-[800px]"
            width="600"
            height="634"
            alt="picture of me, Brett Hicks"
            fetchPriority="high"
          />
        </div>
      </div>
    </div>
  );
}
