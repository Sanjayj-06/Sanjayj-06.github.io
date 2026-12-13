import React, { useState } from 'react';
import { Image, Pressable, StyleSheet, Text, View, useWindowDimensions } from 'react-native';
import { ChevronLeft, ChevronRight, X } from 'lucide-react';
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
        <SectionHeader title="Gallery" />

        {gallery.length === 0 ? (
          <EmptySheetState loading={loading} error={error} tabName="Gallery" />
        ) : (
          <View style={css('pf-grid-3')}>
            {gallery.map((item, idx) => (
              <Pressable
                key={item.id}
                onPress={() => setActiveIndex(idx)}
                style={[styles.tile, css('pf-card')]}
              >
                <Image
                  source={{ uri: item.photo }}
                  style={styles.image}
                  resizeMode="cover"
                  accessibilityLabel={`Gallery photo ${idx + 1}`}
                />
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
                <X size={18} color="#0F295C" />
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
                <Pressable onPress={handlePrev} style={[styles.navBtn, css('pf-pill')]}>
                  <ChevronLeft size={16} color="#1D4ED8" />
                  <Text style={styles.navBtnText}>Prev</Text>
                </Pressable>
                <Pressable onPress={handleNext} style={[styles.navBtn, css('pf-pill')]}>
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
    paddingVertical: 64,
  },
  container: {
    maxWidth: 1120,
    width: '100%',
    alignSelf: 'center',
    paddingHorizontal: 24,
  },
  tile: {
    borderRadius: 12,
    overflow: 'hidden',
    height: 230,
    backgroundColor: '#F8FBFF',
  },
  image: {
    width: '100%',
    height: '100%',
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
    borderRadius: 16,
    padding: 18,
    borderWidth: 1,
    borderColor: '#DBEAFE',
  },
  lightboxHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 12,
  },
  counterText: {
    fontSize: 13.5,
    fontWeight: '600',
    color: '#64748B',
  },
  closeBtn: {
    width: 34,
    height: 34,
    borderRadius: 999,
    backgroundColor: '#EFF6FF',
    alignItems: 'center',
    justifyContent: 'center',
  },
  lightboxImageWrap: {
    width: '100%',
    backgroundColor: '#F8FBFF',
    borderRadius: 10,
    overflow: 'hidden',
  },
  lightboxImage: {
    width: '100%',
    height: '100%',
  },
  controlsRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginTop: 14,
  },
  navBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
    backgroundColor: '#FFFFFF',
    borderWidth: 1,
    borderColor: '#BFDBFE',
    paddingVertical: 8,
    paddingHorizontal: 14,
    borderRadius: 8,
  },
  navBtnText: {
    fontSize: 13.5,
    fontWeight: '600',
    color: '#1D4ED8',
  },
});
