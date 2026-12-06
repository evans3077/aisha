import { BIOGRAPHY_CHAPTERS } from '../data/biographyData';
import { EditorialImage } from './EditorialImage';

export function NarrativeBiographySection() {
  return (
    <section id="biography" className="bg-[#FAF9F6] py-16 sm:py-24">
      <div className="mx-auto max-w-[1040px] px-5 sm:px-8">
        <div className="mx-auto max-w-[760px] border-b border-[#E4E0D8] pb-8 text-center sm:text-left">
          <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[#7A1C24]">
            The Biography
          </p>
          <p className="mt-3 font-serif text-xl italic leading-relaxed text-[#52525B]">
            A coastal story of perseverance, democratic service, and tireless advocacy for women,
            families, and Kilifi County.
          </p>
        </div>

        <div className="mt-14 space-y-20 sm:space-y-24">
          {BIOGRAPHY_CHAPTERS.map((chapter, chapterIdx) => (
            <article
              key={chapter.id}
              id={chapter.id}
              className={chapterIdx > 0 ? 'border-t border-[#E4E0D8] pt-16 sm:pt-20' : ''}
            >
              <div className="mx-auto max-w-[760px]">
                <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[#7A1C24]">
                  {chapter.kicker}
                </p>
                <h2 className="mt-3 font-serif text-[32px] font-bold leading-[1.18] tracking-tight text-[#1A1A1A] text-balance sm:text-[40px]">
                  {chapter.title}
                </h2>
              </div>

              <div className="mt-8 space-y-7">
                {chapter.blocks.map((block, blockIdx) => {
                  if (block.type === 'paragraph' && block.text) {
                    return (
                      <p
                        key={blockIdx}
                        className={`mx-auto max-w-[68ch] text-[17px] leading-[1.75] text-[#1A1A1A] sm:text-[18px] ${
                          block.dropCap ? 'editorial-dropcap' : ''
                        }`}
                      >
                        {block.text}
                      </p>
                    );
                  }

                  if (block.type === 'photo' && block.photo) {
                    return (
                      <div key={blockIdx} className="mx-auto my-10 max-w-[960px] sm:my-14">
                        <EditorialImage
                          src={block.photo.src}
                          alt={block.photo.alt}
                          caption={block.photo.caption}
                          aspectClass="aspect-[4/3] md:aspect-[16/10]"
                          radiusClass="rounded-[16px]"
                          objectPositionClass="object-[center_20%]"
                        />
                      </div>
                    );
                  }

                  if (block.type === 'pullquote' && block.text) {
                    return (
                      <blockquote
                        key={blockIdx}
                        className="mx-auto my-12 max-w-[820px] border-y border-[#E4E0D8] py-9 text-center sm:my-14"
                      >
                        <p className="font-serif text-2xl italic leading-[1.45] text-[#7A1C24] sm:text-3xl">
                          “{block.text}”
                        </p>
                        {block.attribution && (
                          <footer className="mt-4 font-sans text-xs font-semibold uppercase tracking-[0.14em] text-[#52525B]">
                            {block.attribution}
                          </footer>
                        )}
                      </blockquote>
                    );
                  }

                  return null;
                })}
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
