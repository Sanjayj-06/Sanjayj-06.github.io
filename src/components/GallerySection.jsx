import React, { useMemo, useState } from 'react';
import { Image, Pressable, StyleSheet, Text, View, useWindowDimensions } from 'react-native';
import { ChevronLeft, ChevronRight, Maximize2, X } from 'lucide-react';
import SectionHeader from './SectionHeader';
import { css } from '../utils/rnCss';

export default function GallerySection({ gallery }) {
  const { width } = useWindowDimensions();
  const lightboxHeight = width < 640 ? 240 : 380;
  const categories = useMemo(() => {
    const unique = Array.from(new Set(gallery.map((g) => g.category)));
    return ['All', ...unique];
  }, [gallery]);

  const [selectedCategory, setSelectedCategory] = useState('All');
  const [lightboxIndex, setLightboxIndex] = useState(null);

  const filtered = useMemo(() => {
    if (selectedCategory === 'All') return gallery;
    return gallery.filter((g) => g.category === selectedCategory);
  }, [gallery, selectedCategory]);

  const activeItem = lightboxIndex !== null ? filtered[lightboxIndex] : null;

  const handlePrev = () => {
    setLightboxIndex((prev) => (prev === 0 ? filtered.length - 1 : prev - 1));
  };

  const handleNext = () => {
    setLightboxIndex((prev) => (prev === filtered.length - 1 ? 0 : prev + 1));
  };

  return (
    <View nativeID="gallery" style={[styles.section, css('pf-section-ice')]}>
      <View style={styles.container}>
        <SectionHeader
          eyebrow="Moments & Highlights"
          title="Gallery"
          subtitle="Snapshots from conferences, hackathons, workshops, research showcases, and lab sessions."
        />

        {/* Filter Chips */}
        <View style={styles.filterRow}>
          {categories.map((cat) => {
            const active = selectedCategory === cat;
            return (
              <Pressable
                key={cat}
                onPress={() => {
                  setSelectedCategory(cat);
                  setLightboxIndex(null);
                }}
                style={[styles.filterPill, active && styles.filterPillActive]}
              >
                <Text style={[styles.filterText, active && styles.filterTextActive]}>{cat}</Text>
              </Pressable>
            );
          })}
        </View>

        <View style={css('pf-grid-3')}>
          {filtered.map((item, idx) => (
            <Pressable
              key={item.id}
              onPress={() => setLightboxIndex(idx)}
              style={[styles.tile, css('pf-card pf-gallery-tile')]}
            >
              <View style={styles.imageBox}>
                <Image
                  source={{ uri: item.image }}
                  style={styles.image}
                  resizeMode="cover"
                  accessibilityLabel={item.title}
                />
                <View style={[styles.hoverOverlay, css('pf-gallery-overlay')]}>
                  <View style={styles.expandIcon}>
                    <Maximize2 size={16} color="#FFFFFF" />
                  </View>
                  <Text style={styles.overlayCaption} numberOfLines={2}>
                    {item.caption}
                  </Text>
                </View>
              </View>

              <View style={styles.captionBar}>
                <View style={styles.captionHeader}>
                  <Text style={styles.itemCategory}>{item.category}</Text>
                  <Text style={styles.itemDate}>{item.date}</Text>
                </View>
                <Text style={styles.itemTitle}>{item.title}</Text>
              </View>
            </Pressable>
          ))}
        </View>
      </View>

      {/* Lightbox Modal */}
      {activeItem ? (
        <View style={[styles.modalBackdrop, css('pf-modal-backdrop')]}>
          <View style={styles.lightboxCard}>
            <View style={styles.lightboxHeader}>
              <View style={styles.lightboxMeta}>
                <Text style={styles.lightboxBadge}>
                  {activeItem.category} • {activeItem.date}
                </Text>
                <Text style={styles.lightboxTitle}>{activeItem.title}</Text>
              </View>
              <Pressable
                onPress={() => setLightboxIndex(null)}
                style={styles.closeBtn}
                accessibilityLabel="Close gallery lightbox"
              >
                <X size={20} color="#0B2D6B" />
              </Pressable>
            </View>

            <View style={[styles.lightboxImageWrap, { height: lightboxHeight }]}>
              <Image
                source={{ uri: activeItem.image }}
                style={styles.lightboxImage}
                resizeMode="contain"
              />
            </View>

            <Text style={styles.lightboxCaption}>{activeItem.caption}</Text>

            <View style={styles.lightboxControls}>
              <Pressable onPress={handlePrev} style={styles.navBtn}>
                <ChevronLeft size={18} color="#1D4ED8" />
                <Text style={styles.navBtnText}>Previous</Text>
              </Pressable>

              <Text style={styles.counterText}>
                {lightboxIndex + 1} / {filtered.length}
              </Text>

              <Pressable onPress={handleNext} style={styles.navBtn}>
                <Text style={styles.navBtnText}>Next</Text>
                <ChevronRight size={18} color="#1D4ED8" />
              </Pressable>
            </View>
          </View>
        </View>
      ) : null}
    </View>
  );
}

const styles = StyleSheet.create({
  section: {
    width: '100%',
    paddingVertical: 76,
  },
  container: {
    maxWidth: 1180,
    width: '100%',
    alignSelf: 'center',
    paddingHorizontal: 24,
  },
  filterRow: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 10,
    marginBottom: 28,
  },
  filterPill: {
    paddingVertical: 8,
    paddingHorizontal: 16,
    borderRadius: 999,
    backgroundColor: '#FFFFFF',
    borderWidth: 1,
    borderColor: '#BFDBFE',
  },
  filterPillActive: {
    backgroundColor: '#1D4ED8',
    borderColor: '#1D4ED8',
  },
  filterText: {
    fontSize: 13,
    fontWeight: '700',
    color: '#1E3A8A',
  },
  filterTextActive: {
    color: '#FFFFFF',
  },
  tile: {
    borderRadius: 20,
    overflow: 'hidden',
  },
  imageBox: {
    width: '100%',
    height: 215,
    backgroundColor: '#DBEAFE',
    position: 'relative',
  },
  image: {
    width: '100%',
    height: '100%',
  },
  hoverOverlay: {
    ...StyleSheet.absoluteFillObject,
    padding: 16,
    justifyContent: 'space-between',
  },
  expandIcon: {
    alignSelf: 'flex-end',
    width: 34,
    height: 34,
    borderRadius: 999,
    backgroundColor: 'rgba(29, 78, 216, 0.9)',
    alignItems: 'center',
    justifyContent: 'center',
  },
  overlayCaption: {
    color: '#FFFFFF',
    fontSize: 13,
    lineHeight: 19,
    fontWeight: '600',
  },
  captionBar: {
    padding: 16,
    backgroundColor: '#FFFFFF',
  },
  captionHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 6,
  },
  itemCategory: {
    fontSize: 11.5,
    fontWeight: '700',
    color: '#2563EB',
    textTransform: 'uppercase',
    letterSpacing: 0.7,
  },
  itemDate: {
    fontSize: 12,
    fontWeight: '600',
    color: '#64748B',
  },
  itemTitle: {
    fontSize: 16,
    fontWeight: '700',
    color: '#0B2D6B',
  },
  modalBackdrop: {
    alignItems: 'center',
    justifyContent: 'center',
    padding: 20,
  },
  lightboxCard: {
    maxWidth: 780,
    width: '100%',
    backgroundColor: '#FFFFFF',
    borderRadius: 24,
    padding: 22,
    borderWidth: 1,
    borderColor: '#BFDBFE',
  },
  lightboxHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
    gap: 14,
    marginBottom: 14,
  },
  lightboxMeta: {
    flex: 1,
  },
  lightboxBadge: {
    fontSize: 12,
    fontWeight: '700',
    color: '#2563EB',
    textTransform: 'uppercase',
    letterSpacing: 0.7,
    marginBottom: 4,
  },
  lightboxTitle: {
    fontSize: 20,
    fontWeight: '800',
    color: '#0B2D6B',
    fontFamily: "'Plus Jakarta Sans', 'Inter', sans-serif",
  },
  closeBtn: {
    width: 38,
    height: 38,
    borderRadius: 999,
    backgroundColor: '#EFF6FF',
    alignItems: 'center',
    justifyContent: 'center',
  },
  lightboxImageWrap: {
    width: '100%',
    height: 380,
    borderRadius: 16,
    overflow: 'hidden',
    backgroundColor: '#F4F8FF',
    borderWidth: 1,
    borderColor: '#DBEAFE',
    marginBottom: 14,
  },
  lightboxImage: {
    width: '100%',
    height: '100%',
  },
  lightboxCaption: {
    fontSize: 14.5,
    lineHeight: 22,
    color: '#334155',
    marginBottom: 18,
  },
  lightboxControls: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  navBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    backgroundColor: '#EFF6FF',
    borderWidth: 1,
    borderColor: '#BFDBFE',
    paddingVertical: 9,
    paddingHorizontal: 14,
    borderRadius: 10,
  },
  navBtnText: {
    fontSize: 13.5,
    fontWeight: '700',
    color: '#1D4ED8',
  },
  counterText: {
    fontSize: 13.5,
    fontWeight: '700',
    color: '#64748B',
  },
});
