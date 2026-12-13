import React, { useState } from 'react';
import { Image, Pressable, StyleSheet, Text, View, useWindowDimensions } from 'react-native';
import { X } from 'lucide-react';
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
        <SectionHeader title="Research & Presentations" />

        {research.length === 0 ? (
          <EmptySheetState loading={loading} error={error} tabName="Research" />
        ) : (
          <View style={styles.list}>
            {research.map((item) => (
              <View key={item.id} style={[styles.card, css('pf-card')]}>
                <View style={styles.bodyCol}>
                  {item.title ? <Text style={styles.title}>{item.title}</Text> : null}
                  {item.description ? (
                    <Text style={styles.description}>{item.description}</Text>
                  ) : null}
                </View>

                {item.images.length > 0 ? (
                  <View style={styles.imagesRow}>
                    {item.images.map((imgUrl, idx) => (
                      <Pressable
                        key={idx}
                        onPress={() => setPreviewImage({ url: imgUrl, title: item.title })}
                        style={styles.thumbWrap}
                      >
                        <Image
                          source={{ uri: imgUrl }}
                          style={styles.thumb}
                          resizeMode="cover"
                          accessibilityLabel={item.title || 'Research visual'}
                        />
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
                <X size={18} color="#0F295C" />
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
    paddingVertical: 64,
  },
  container: {
    maxWidth: 1120,
    width: '100%',
    alignSelf: 'center',
    paddingHorizontal: 24,
  },
  list: {
    gap: 16,
  },
  card: {
    borderRadius: 14,
    padding: 22,
    gap: 16,
  },
  bodyCol: {
    gap: 8,
  },
  title: {
    fontSize: 18,
    lineHeight: 26,
    fontWeight: '700',
    color: '#0F295C',
    fontFamily: "'Plus Jakarta Sans', 'Inter', sans-serif",
  },
  description: {
    fontSize: 14.5,
    lineHeight: 23,
    color: '#334155',
  },
  imagesRow: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 12,
  },
  thumbWrap: {
    width: 180,
    height: 118,
    borderRadius: 10,
    overflow: 'hidden',
    borderWidth: 1,
    borderColor: '#DBEAFE',
    backgroundColor: '#F8FBFF',
  },
  thumb: {
    width: '100%',
    height: '100%',
  },
  modalBackdrop: {
    alignItems: 'center',
    justifyContent: 'center',
    padding: 20,
  },
  modalCard: {
    maxWidth: 780,
    width: '100%',
    backgroundColor: '#FFFFFF',
    borderRadius: 16,
    padding: 20,
    borderWidth: 1,
    borderColor: '#DBEAFE',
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
    fontSize: 17,
    fontWeight: '700',
    color: '#0F295C',
  },
  closeBtn: {
    width: 34,
    height: 34,
    borderRadius: 999,
    backgroundColor: '#EFF6FF',
    alignItems: 'center',
    justifyContent: 'center',
  },
  modalImgWrap: {
    width: '100%',
    backgroundColor: '#F8FBFF',
    borderRadius: 10,
    overflow: 'hidden',
  },
  modalImg: {
    width: '100%',
    height: '100%',
  },
});
