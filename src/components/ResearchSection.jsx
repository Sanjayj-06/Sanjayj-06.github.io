import React, { useState } from 'react';
import { Image, Pressable, StyleSheet, Text, View, useWindowDimensions } from 'react-native';
import { BookOpen, Maximize2, X } from 'lucide-react';
import SectionHeader from './SectionHeader';
import EmptySheetState from './EmptySheetState';
import { css } from '../utils/rnCss';

export default function ResearchSection({ research, loading, error }) {
  const [previewImage, setPreviewImage] = useState(null);
  const { width } = useWindowDimensions();
  const modalImgHeight = width < 640 ? 240 : 420;

  return (
    <View nativeID="research" style={[styles.section, css('pf-section-white')]}>
      <View style={styles.container}>
        <SectionHeader
          eyebrow="Scholarship & Inquiry"
          title="Research & Presentations"
        />

        {research.length === 0 ? (
          <EmptySheetState loading={loading} error={error} tabName="Research" />
        ) : (
          <View style={styles.list}>
            {research.map((item, idx) => (
              <View key={item.id} style={[styles.card, css('pf-card')]}>
                <View style={styles.badgeRow}>
                  <View style={styles.indexBadge}>
                    <Text style={styles.indexText}>{String(idx + 1).padStart(2, '0')}</Text>
                  </View>
                  <View style={styles.iconPill}>
                    <BookOpen size={14} color="#1D4ED8" />
                  </View>
                </View>

                {item.title ? <Text style={styles.title}>{item.title}</Text> : null}
                {item.description ? (
                  <Text style={styles.description}>{item.description}</Text>
                ) : null}

                {item.images.length > 0 ? (
                  <View style={styles.imagesRow}>
                    {item.images.map((imgUrl, imgIdx) => (
                      <Pressable
                        key={imgIdx}
                        onPress={() => setPreviewImage({ url: imgUrl, title: item.title })}
                        style={[styles.thumbWrap, css('pf-gallery-tile')]}
                      >
                        <Image
                          source={{ uri: imgUrl }}
                          style={styles.thumb}
                          resizeMode="cover"
                          accessibilityLabel={item.title || 'Research visual'}
                        />
                        <View style={[styles.thumbOverlay, css('pf-gallery-overlay')]}>
                          <View style={styles.expandIcon}>
                            <Maximize2 size={14} color="#FFFFFF" />
                          </View>
                        </View>
                      </Pressable>
                    ))}
                  </View>
                ) : null}
              </View>
            ))}
          </View>
        )}
      </View>

      {previewImage ? (
        <View style={[styles.modalBackdrop, css('pf-modal-backdrop')]}>
          <View style={styles.modalCard}>
            <View style={styles.modalHeader}>
              <Text style={styles.modalTitle} numberOfLines={2}>
                {previewImage.title}
              </Text>
              <Pressable
                onPress={() => setPreviewImage(null)}
                style={styles.closeBtn}
                accessibilityLabel="Close image preview"
              >
                <X size={18} color="#0B2D6B" />
              </Pressable>
            </View>
            <View style={[styles.modalImgWrap, { height: modalImgHeight }]}>
              <Image
                source={{ uri: previewImage.url }}
                style={styles.modalImg}
                resizeMode="contain"
              />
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
  list: {
    gap: 20,
  },
  card: {
    borderRadius: 20,
    padding: 26,
  },
  badgeRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    marginBottom: 14,
  },
  indexBadge: {
    backgroundColor: '#0B2D6B',
    paddingVertical: 4,
    paddingHorizontal: 10,
    borderRadius: 8,
  },
  indexText: {
    color: '#FFFFFF',
    fontSize: 12,
    fontWeight: '800',
  },
  iconPill: {
    width: 28,
    height: 28,
    borderRadius: 8,
    backgroundColor: '#EFF6FF',
    borderWidth: 1,
    borderColor: '#BFDBFE',
    alignItems: 'center',
    justifyContent: 'center',
  },
  title: {
    fontSize: 20,
    lineHeight: 28,
    fontWeight: '800',
    color: '#0B2D6B',
    fontFamily: "'Plus Jakarta Sans', 'Inter', sans-serif",
    marginBottom: 8,
  },
  description: {
    fontSize: 15,
    lineHeight: 24,
    color: '#334155',
  },
  imagesRow: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 14,
    marginTop: 18,
  },
  thumbWrap: {
    width: 200,
    height: 132,
    borderRadius: 14,
    overflow: 'hidden',
    borderWidth: 1,
    borderColor: '#BFDBFE',
    backgroundColor: '#F4F8FF',
    position: 'relative',
  },
  thumb: {
    width: '100%',
    height: '100%',
  },
  thumbOverlay: {
    ...StyleSheet.absoluteFillObject,
    padding: 10,
    alignItems: 'flex-end',
    justifyContent: 'flex-start',
  },
  expandIcon: {
    width: 28,
    height: 28,
    borderRadius: 999,
    backgroundColor: 'rgba(29, 78, 216, 0.9)',
    alignItems: 'center',
    justifyContent: 'center',
  },
  modalBackdrop: {
    alignItems: 'center',
    justifyContent: 'center',
    padding: 20,
  },
  modalCard: {
    maxWidth: 800,
    width: '100%',
    backgroundColor: '#FFFFFF',
    borderRadius: 22,
    padding: 22,
    borderWidth: 1,
    borderColor: '#BFDBFE',
  },
  modalHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    gap: 12,
    marginBottom: 14,
  },
  modalTitle: {
    flex: 1,
    fontSize: 18,
    fontWeight: '800',
    color: '#0B2D6B',
    fontFamily: "'Plus Jakarta Sans', 'Inter', sans-serif",
  },
  closeBtn: {
    width: 36,
    height: 36,
    borderRadius: 999,
    backgroundColor: '#EFF6FF',
    alignItems: 'center',
    justifyContent: 'center',
  },
  modalImgWrap: {
    width: '100%',
    backgroundColor: '#F4F8FF',
    borderRadius: 14,
    overflow: 'hidden',
  },
  modalImg: {
    width: '100%',
    height: '100%',
  },
});
