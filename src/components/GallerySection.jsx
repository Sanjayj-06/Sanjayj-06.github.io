import React, { useState } from 'react';
import { Image, Pressable, StyleSheet, Text, View, useWindowDimensions } from 'react-native';
import { ChevronLeft, ChevronRight, Maximize2, X } from 'lucide-react';
import SectionHeader from './SectionHeader';
import EmptySheetState from './EmptySheetState';
import { css } from '../utils/rnCss';

export default function GallerySection({ gallery, loading, error }) {
  const [activeIndex, setActiveIndex] = useState(null);
  const { width } = useWindowDimensions();
  const lightboxHeight = width < 640 ? 250 : 430;

  const activePhoto = activeIndex !== null ? gallery[activeIndex] : null;

  const handlePrev = () => {
    setActiveIndex((prev) => (prev === 0 ? gallery.length - 1 : prev - 1));
  };

  const handleNext = () => {
    setActiveIndex((prev) => (prev === gallery.length - 1 ? 0 : prev + 1));
  };

  return (
    <View nativeID="gallery" style={[styles.section, css('pf-section-white')]}>
      <View style={styles.container}>
        <SectionHeader eyebrow="Moments & Highlights" title="Gallery" />

        {gallery.length === 0 ? (
          <EmptySheetState loading={loading} error={error} tabName="Gallery" />
        ) : (
          <View style={css('pf-grid-3')}>
            {gallery.map((item, idx) => (
              <Pressable
                key={item.id}
                onPress={() => setActiveIndex(idx)}
                style={[styles.tile, css('pf-card pf-gallery-tile')]}
              >
                <Image
                  source={{ uri: item.photo }}
                  style={styles.image}
                  resizeMode="cover"
                  accessibilityLabel={`Gallery photo ${idx + 1}`}
                />
                <View style={[styles.hoverOverlay, css('pf-gallery-overlay')]}>
                  <View style={styles.expandIcon}>
                    <Maximize2 size={15} color="#FFFFFF" />
                  </View>
                </View>
              </Pressable>
            ))}
          </View>
        )}
      </View>

      {activePhoto ? (
        <View style={[styles.modalBackdrop, css('pf-modal-backdrop')]}>
          <View style={styles.lightboxCard}>
            <View style={styles.lightboxHeader}>
              <Text style={styles.counterText}>
                {activeIndex + 1} / {gallery.length}
              </Text>
              <Pressable
                onPress={() => setActiveIndex(null)}
                style={styles.closeBtn}
                accessibilityLabel="Close photo"
              >
                <X size={18} color="#0B2D6B" />
              </Pressable>
            </View>

            <View style={[styles.lightboxImageWrap, { height: lightboxHeight }]}>
              <Image
                source={{ uri: activePhoto.photo }}
                style={styles.lightboxImage}
                resizeMode="contain"
              />
            </View>

            {gallery.length > 1 ? (
              <View style={styles.controlsRow}>
                <Pressable onPress={handlePrev} style={[styles.navBtn, css('pf-action-pill')]}>
                  <ChevronLeft size={16} color="#1D4ED8" />
                  <Text style={styles.navBtnText}>Previous</Text>
                </Pressable>
                <Pressable onPress={handleNext} style={[styles.navBtn, css('pf-action-pill')]}>
                  <Text style={styles.navBtnText}>Next</Text>
                  <ChevronRight size={16} color="#1D4ED8" />
                </Pressable>
              </View>
            ) : null}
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
  tile: {
    borderRadius: 18,
    height: 240,
    backgroundColor: '#EFF6FF',
    position: 'relative',
  },
  image: {
    width: '100%',
    height: '100%',
  },
  hoverOverlay: {
    ...StyleSheet.absoluteFillObject,
    padding: 14,
    alignItems: 'flex-end',
    justifyContent: 'flex-start',
  },
  expandIcon: {
    width: 34,
    height: 34,
    borderRadius: 999,
    backgroundColor: 'rgba(29, 78, 216, 0.92)',
    alignItems: 'center',
    justifyContent: 'center',
  },
  modalBackdrop: {
    alignItems: 'center',
    justifyContent: 'center',
    padding: 20,
  },
  lightboxCard: {
    maxWidth: 800,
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
    alignItems: 'center',
    marginBottom: 14,
  },
  counterText: {
    fontSize: 13.5,
    fontWeight: '700',
    color: '#1D4ED8',
  },
  closeBtn: {
    width: 36,
    height: 36,
    borderRadius: 999,
    backgroundColor: '#EFF6FF',
    alignItems: 'center',
    justifyContent: 'center',
  },
  lightboxImageWrap: {
    width: '100%',
    backgroundColor: '#F4F8FF',
    borderRadius: 16,
    borderWidth: 1,
    borderColor: '#DBEAFE',
    overflow: 'hidden',
  },
  lightboxImage: {
    width: '100%',
    height: '100%',
  },
  controlsRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginTop: 16,
  },
  navBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    backgroundColor: '#EFF6FF',
    borderWidth: 1,
    borderColor: '#BFDBFE',
    paddingVertical: 9,
    paddingHorizontal: 15,
    borderRadius: 10,
  },
  navBtnText: {
    fontSize: 13.5,
    fontWeight: '700',
    color: '#1D4ED8',
  },
});
