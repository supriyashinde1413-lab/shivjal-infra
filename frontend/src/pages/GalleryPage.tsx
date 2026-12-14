import { Check } from 'lucide-react'
import { AnimatePresence, motion } from 'framer-motion'
import { useMemo, useState } from 'react'
import facadeFullImg from '@/assets/visuals/optimized/facade-twilight-study-full.jpg'
import { GalleryCard, GalleryLightbox } from '@/components/gallery'
import { PageHero, PageShell } from '@/components/layout'
import { ScrollReveal } from '@/components/motion'
import { Container, LinkButton, Section, SectionHeading } from '@/components/ui'
import {
  ALL_DISPLAY_GALLERY_ITEMS,
  filterGalleryItems,
  getAvailableGalleryCategories,
  type GalleryFilterCategory,
  type GalleryMediaItem,
} from '@/data'
import { usePrefersReducedMotion } from '@/hooks'

/** World-class luxury architectural Gallery page with category filters, hover zoom, and interactive lightbox. */
export function GalleryPage() {
  const [selectedCategory, setSelectedCategory] = useState<GalleryFilterCategory>('All')
  const [activeLightboxIndex, setActiveLightboxIndex] = useState<number | null>(null)
  const reducedMotion = usePrefersReducedMotion()

  const availableCategories = useMemo(
    () => getAvailableGalleryCategories(ALL_DISPLAY_GALLERY_ITEMS),
    [],
  )

  const filteredItems = useMemo(
    () => filterGalleryItems(ALL_DISPLAY_GALLERY_ITEMS, selectedCategory),
    [selectedCategory],
  )

  const handleCategoryChange = (category: GalleryFilterCategory) => {
    setActiveLightboxIndex(null)
    setSelectedCategory(category)
  }

  const handleOpenItem = (item: GalleryMediaItem) => {
    const idx = filteredItems.findIndex((entry) => entry.id === item.id)
    setActiveLightboxIndex(idx >= 0 ? idx : 0)
  }

  return (
    <PageShell overlayHero>
      {/* 1. Cinematic Gallery Hero */}
      <PageHero
        eyebrow="Our Masterpiece Portfolio"
        title="Architectural Landmark Gallery"
        subtitle="Explore our signature residential, commercial, and ongoing development projects across Phaltan & Satara district."
        backgroundImage={facadeFullImg}
        backgroundAlt="Twilight limestone and champagne-gold architectural facade study"
        imageCaption="SHIVJAL INFRA · Architectural Portfolio"
        actions={
          <>
            <a href="#gallery-masonry" className="si-btn si-btn--primary si-btn--lg">
              Explore Gallery
            </a>
            <LinkButton to="/projects" variant="outline" size="lg">
              View Our Projects
            </LinkButton>
          </>
        }
      />

      {/* 2. Luxury Architectural Gallery & Category Filters */}
      <Section id="gallery-masonry" surface="ivory" spacing="spacious" ambient>
        <Container>
          <div className="si-section-header-row">
            <SectionHeading
              eyebrow="Our Masterpiece Portfolio"
              title="Architectural Landmark Gallery"
              subtitle="Explore our signature residential, commercial, and ongoing development projects across Phaltan & Satara district."
            />

            <span className="si-gallery-count tabular-nums">
              Showing <strong>{filteredItems.length}</strong>{' '}
              {filteredItems.length === 1 ? 'frame' : 'frames'}
            </span>
          </div>

          <div className="si-gallery-verified-ribbon">
            <span className="si-gallery-verified-ribbon__icon" aria-hidden="true">
              <Check size={13} />
            </span>
            <span>Verified Project Records &amp; Architectural Media</span>
          </div>

          {/* Category Filters */}
          <div
            className="si-gallery-filter-bar si-gallery-filter-bar--luxury"
            role="tablist"
            aria-label="Filter Gallery by Category"
          >
            {availableCategories.map((category) => {
              const isSelected = selectedCategory === category
              return (
                <button
                  key={category}
                  type="button"
                  role="tab"
                  aria-selected={isSelected}
                  className={[
                    'si-filter-pill si-filter-pill--animated si-filter-pill--luxury',
                    isSelected ? 'si-filter-pill--active' : '',
                  ]
                    .filter(Boolean)
                    .join(' ')}
                  onClick={() => handleCategoryChange(category)}
                >
                  {isSelected && !reducedMotion && (
                    <motion.span
                      layoutId="si-gallery-filter-pill"
                      className="si-filter-pill__bg"
                      transition={{ duration: 0.32, ease: [0.22, 1, 0.36, 1] }}
                    />
                  )}
                  <span className="si-filter-pill__label">{category}</span>
                </button>
              )
            })}
          </div>

          {/* Responsive 3-Column Architectural Grid */}
          <AnimatePresence mode="wait">
            <motion.div
              key={selectedCategory}
              initial={reducedMotion ? false : { opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={reducedMotion ? { opacity: 0 } : { opacity: 0 }}
              transition={{ duration: reducedMotion ? 0.01 : 0.2 }}
              className="si-gallery-grid"
            >
              {filteredItems.map((item, idx) => (
                <GalleryCard key={item.id} item={item} index={idx} onOpen={handleOpenItem} />
              ))}
            </motion.div>
          </AnimatePresence>
        </Container>
      </Section>

      {/* 3. Portfolio Cross-Navigation CTA */}
      <Section id="gallery-cta" surface="navy" spacing="spacious" ambient gridOverlay>
        <Container narrow>
          <ScrollReveal>
            <div className="si-final-cta">
              <SectionHeading
                align="center"
                eyebrow="Continue Exploring"
                title="EXPERIENCE OUR DEVELOPMENTS & PROPERTIES."
                subtitle="Explore structured project masterplans, property discovery listings, or connect directly with the Shivjal Infra desk."
              />
              <div className="si-final-cta__actions">
                <LinkButton to="/properties" variant="primary" size="lg" showArrow>
                  Discover Properties
                </LinkButton>
                <LinkButton to="/contact" variant="outline" size="lg">
                  Enquire Now
                </LinkButton>
              </div>
            </div>
          </ScrollReveal>
        </Container>
      </Section>

      {/* Full-Size Lightbox & Video Viewer */}
      <GalleryLightbox
        items={filteredItems}
        activeIndex={activeLightboxIndex}
        onClose={() => setActiveLightboxIndex(null)}
        onSelectIndex={setActiveLightboxIndex}
      />
    </PageShell>
  )
}
