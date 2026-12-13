import React, { useState } from 'react';
import { Image, Linking, Pressable, StyleSheet, Text, View, useWindowDimensions } from 'react-native';
import { Calendar, Clock, ExternalLink, Play, Video, X } from 'lucide-react';
import SectionHeader from './SectionHeader';
import { css } from '../utils/rnCss';

export default function TalksSection({ talks }) {
  const [activeTalk, setActiveTalk] = useState(null);
  const { width } = useWindowDimensions();
  const modalVideoHeight = width < 640 ? 220 : 410;

  return (
    <View nativeID="talks" style={[styles.section, css('pf-section-white')]}>
      <View style={styles.container}>
        <SectionHeader
          eyebrow="Keynotes & Tech Sessions"
          title="Talks & Video Sessions"
          subtitle="Recorded conference talks, technical walkthroughs, and community keynote sessions."
        />

        <View style={css('pf-grid-3')}>
          {talks.map((talk) => (
            <Pressable
              key={talk.id}
              onPress={() => setActiveTalk(talk)}
              style={[styles.card, css('pf-card')]}
            >
              {/* Video Thumbnail + Play Button */}
              <View style={[styles.thumbWrap, css('pf-talk-thumb-wrap')]}>
                <Image
                  source={{ uri: talk.thumbnail }}
                  style={styles.thumbnail}
                  resizeMode="cover"
                  accessibilityLabel={talk.title}
                />
                <View style={styles.thumbOverlay}>
                  <View style={[styles.playButton, css('pf-talk-play')]}>
                    <Play size={22} color="#FFFFFF" fill="#FFFFFF" />
                  </View>
                </View>

                <View style={styles.durationBadge}>
                  <Clock size={12} color="#FFFFFF" />
                  <Text style={styles.durationText}>{talk.duration}</Text>
                </View>
              </View>

              <View style={styles.cardBody}>
                <View style={styles.metaRow}>
                  <View style={styles.eventPill}>
                    <Video size={12} color="#1D4ED8" />
                    <Text style={styles.eventText}>{talk.event}</Text>
                  </View>
                  <View style={styles.dateRow}>
                    <Calendar size={12} color="#64748B" />
                    <Text style={styles.dateText}>{talk.date}</Text>
                  </View>
                </View>

                <Text style={styles.title}>{talk.title}</Text>
                <Text style={styles.summary}>{talk.summary}</Text>

                <View style={styles.watchPrompt}>
                  <Text style={styles.watchPromptText}>Watch Talk</Text>
                  <Play size={13} color="#1D4ED8" />
                </View>
              </View>
            </Pressable>
          ))}
        </View>
      </View>

      {/* Video Player Modal */}
      {activeTalk ? (
        <View style={[styles.modalBackdrop, css('pf-modal-backdrop')]}>
          <View style={styles.modalCard}>
            <View style={styles.modalHeader}>
              <View style={styles.modalTitleGroup}>
                <Text style={styles.modalEvent}>{activeTalk.event} • {activeTalk.date}</Text>
                <Text style={styles.modalTitle}>{activeTalk.title}</Text>
              </View>
              <Pressable
                onPress={() => setActiveTalk(null)}
                style={styles.closeBtn}
                accessibilityLabel="Close video modal"
              >
                <X size={20} color="#0B2D6B" />
              </Pressable>
            </View>

            <View style={[styles.videoFrameWrap, { height: modalVideoHeight }]}>
              {activeTalk.videoEmbedUrl ? (
                <iframe
                  src={activeTalk.videoEmbedUrl}
                  title={activeTalk.title}
                  style={{ width: '100%', height: '100%', border: 'none' }}
                  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                  allowFullScreen
                />
              ) : (
                <View style={styles.placeholderPlayer}>
                  <Image
                    source={{ uri: activeTalk.thumbnail }}
                    style={styles.placeholderBg}
                    resizeMode="cover"
                  />
                  <View style={styles.placeholderOverlay}>
                    <View style={styles.placeholderBadge}>
                      <Video size={26} color="#FFFFFF" />
                    </View>
                    <Text style={styles.placeholderHeading}>Video Embed Ready</Text>
                    <Text style={styles.placeholderHint}>
                      Add your YouTube/Vimeo embed URL in{' '}
                      <Text style={styles.codeInline}>src/data/portfolioData.js</Text>{' '}
                      (field: <Text style={styles.codeInline}>videoEmbedUrl</Text>) to play directly here.
                    </Text>
                    {activeTalk.externalUrl ? (
                      <Pressable
                        onPress={() => Linking.openURL(activeTalk.externalUrl)}
                        style={[styles.externalBtn, css('pf-btn-primary')]}
                      >
                        <Text style={styles.externalBtnText}>Open Video Link</Text>
                        <ExternalLink size={15} color="#FFFFFF" />
                      </Pressable>
                    ) : null}
                  </View>
                </View>
              )}
            </View>

            <Text style={styles.modalSummary}>{activeTalk.summary}</Text>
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
  card: {
    borderRadius: 22,
    overflow: 'hidden',
  },
  thumbWrap: {
    width: '100%',
    height: 195,
    backgroundColor: '#0B2D6B',
  },
  thumbnail: {
    width: '100%',
    height: '100%',
  },
  thumbOverlay: {
    ...StyleSheet.absoluteFillObject,
    backgroundColor: 'rgba(7, 29, 73, 0.22)',
    alignItems: 'center',
    justifyContent: 'center',
  },
  playButton: {
    width: 54,
    height: 54,
    borderRadius: 999,
    backgroundColor: 'rgba(37, 99, 235, 0.92)',
    borderWidth: 3,
    borderColor: 'rgba(255,255,255,0.85)',
    alignItems: 'center',
    justifyContent: 'center',
    paddingLeft: 3,
  },
  durationBadge: {
    position: 'absolute',
    bottom: 12,
    right: 12,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 5,
    backgroundColor: 'rgba(7, 29, 73, 0.82)',
    paddingVertical: 4,
    paddingHorizontal: 10,
    borderRadius: 999,
  },
  durationText: {
    fontSize: 11.5,
    fontWeight: '700',
    color: '#FFFFFF',
  },
  cardBody: {
    padding: 22,
    flex: 1,
  },
  metaRow: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: 8,
    marginBottom: 12,
  },
  eventPill: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 5,
    backgroundColor: '#EFF6FF',
    borderWidth: 1,
    borderColor: '#BFDBFE',
    paddingVertical: 4,
    paddingHorizontal: 10,
    borderRadius: 999,
  },
  eventText: {
    fontSize: 11.5,
    fontWeight: '700',
    color: '#1D4ED8',
  },
  dateRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 5,
  },
  dateText: {
    fontSize: 12,
    fontWeight: '600',
    color: '#64748B',
  },
  title: {
    fontSize: 18,
    lineHeight: 25,
    fontWeight: '800',
    color: '#0B2D6B',
    fontFamily: "'Plus Jakarta Sans', 'Inter', sans-serif",
    marginBottom: 10,
  },
  summary: {
    fontSize: 14,
    lineHeight: 22,
    color: '#475569',
    marginBottom: 16,
  },
  watchPrompt: {
    marginTop: 'auto',
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
  },
  watchPromptText: {
    fontSize: 13.5,
    fontWeight: '700',
    color: '#1D4ED8',
  },
  modalBackdrop: {
    alignItems: 'center',
    justifyContent: 'center',
    padding: 20,
  },
  modalCard: {
    maxWidth: 820,
    width: '100%',
    backgroundColor: '#FFFFFF',
    borderRadius: 24,
    padding: 24,
    borderWidth: 1,
    borderColor: '#BFDBFE',
  },
  modalHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
    gap: 16,
    marginBottom: 16,
  },
  modalTitleGroup: {
    flex: 1,
  },
  modalEvent: {
    fontSize: 12.5,
    fontWeight: '700',
    color: '#2563EB',
    textTransform: 'uppercase',
    letterSpacing: 0.7,
    marginBottom: 4,
  },
  modalTitle: {
    fontSize: 21,
    lineHeight: 28,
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
  videoFrameWrap: {
    width: '100%',
    height: 410,
    borderRadius: 16,
    overflow: 'hidden',
    backgroundColor: '#071D49',
    marginBottom: 16,
  },
  placeholderPlayer: {
    width: '100%',
    height: '100%',
    position: 'relative',
  },
  placeholderBg: {
    width: '100%',
    height: '100%',
    opacity: 0.35,
  },
  placeholderOverlay: {
    ...StyleSheet.absoluteFillObject,
    backgroundColor: 'rgba(7, 29, 73, 0.72)',
    alignItems: 'center',
    justifyContent: 'center',
    padding: 28,
  },
  placeholderBadge: {
    width: 60,
    height: 60,
    borderRadius: 999,
    backgroundColor: '#2563EB',
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 14,
  },
  placeholderHeading: {
    fontSize: 20,
    fontWeight: '800',
    color: '#FFFFFF',
    marginBottom: 8,
  },
  placeholderHint: {
    fontSize: 14.5,
    lineHeight: 22,
    color: '#DBEAFE',
    textAlign: 'center',
    maxWidth: 460,
    marginBottom: 20,
  },
  codeInline: {
    fontFamily: 'monospace',
    color: '#FFFFFF',
    fontWeight: '700',
  },
  externalBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    paddingVertical: 11,
    paddingHorizontal: 20,
    borderRadius: 12,
  },
  externalBtnText: {
    color: '#FFFFFF',
    fontWeight: '700',
    fontSize: 14,
  },
  modalSummary: {
    fontSize: 14.5,
    lineHeight: 23,
    color: '#334155',
  },
});
