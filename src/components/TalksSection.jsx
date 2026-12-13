import React, { useState } from 'react';
import { Linking, Pressable, StyleSheet, Text, View, useWindowDimensions } from 'react-native';
import { Calendar, ExternalLink, Play, Video, X } from 'lucide-react';
import SectionHeader from './SectionHeader';
import EmptySheetState from './EmptySheetState';
import DescriptionList from './DescriptionList';
import { resolveVideoPlayer } from '../services/googleSheetService';
import { css } from '../utils/rnCss';

export default function TalksSection({ talks, loading, error }) {
  const [activeTalk, setActiveTalk] = useState(null);
  const { width } = useWindowDimensions();
  const modalVideoHeight = width < 640 ? 220 : 410;

  const resolvedPlayer = activeTalk ? resolveVideoPlayer(activeTalk.videoLink) : null;

  return (
    <View nativeID="talks" style={[styles.section, css('pf-section-ice')]}>
      <View style={styles.container}>
        <SectionHeader title="Talks" />

        {talks.length === 0 ? (
          <EmptySheetState loading={loading} error={error} tabName="Talks" />
        ) : (
          <View style={css('pf-grid-2')}>
            {talks.map((talk) => {
              const player = resolveVideoPlayer(talk.videoLink);
              return (
                <View key={talk.id} style={[styles.card, css('pf-card')]}>
                  <Pressable
                    onPress={() => talk.videoLink && setActiveTalk(talk)}
                    style={[styles.thumbWrap, css('pf-talk-thumb-wrap')]}
                  >
                    {player.type === 'video' ? (
                      <video
                        src={player.src}
                        muted
                        playsInline
                        preload="metadata"
                        style={{ width: '100%', height: '100%', objectFit: 'cover' }}
                      />
                    ) : (
                      <View style={[styles.fallbackBanner, css('pf-blue-panel')]}>
                        <Video size={34} color="#BFDBFE" />
                      </View>
                    )}

                    <View style={styles.thumbOverlay}>
                      <View style={[styles.playButton, css('pf-talk-play')]}>
                        <Play size={22} color="#FFFFFF" fill="#FFFFFF" />
                      </View>
                    </View>
                  </Pressable>

                  <View style={styles.body}>
                    {talk.monthYear ? (
                      <View style={styles.datePill}>
                        <Calendar size={12} color="#1D4ED8" />
                        <Text style={styles.dateText}>{talk.monthYear}</Text>
                      </View>
                    ) : null}

                    {talk.title ? <Text style={styles.title}>{talk.title}</Text> : null}
                    {talk.description ? (
                      <DescriptionList
                        description={talk.description}
                        style={styles.description}
                        containerStyle={styles.descriptionList}
                      />
                    ) : null}

                    {talk.videoLink ? (
                      <View style={styles.actionsRow}>
                        <Pressable
                          onPress={() => setActiveTalk(talk)}
                          style={[styles.watchBtn, css('pf-btn-primary')]}
                        >
                          <Play size={14} color="#FFFFFF" fill="#FFFFFF" />
                          <Text style={styles.watchBtnText}>Watch Talk</Text>
                        </Pressable>

                        <Pressable
                          onPress={() => Linking.openURL(talk.videoLink)}
                          style={[styles.extBtn, css('pf-action-pill')]}
                          accessibilityLabel="Open video link"
                        >
                          <ExternalLink size={15} color="#1D4ED8" />
                        </Pressable>
                      </View>
                    ) : null}
                  </View>
                </View>
              );
            })}
          </View>
        )}
      </View>

      {activeTalk ? (
        <View style={[styles.modalBackdrop, css('pf-modal-backdrop')]}>
          <View style={styles.modalCard}>
            <View style={styles.modalHeader}>
              <View style={styles.modalTitleCol}>
                {activeTalk.monthYear ? (
                  <Text style={styles.modalDate}>{activeTalk.monthYear}</Text>
                ) : null}
                <Text style={styles.modalTitle}>{activeTalk.title}</Text>
              </View>
              <Pressable
                onPress={() => setActiveTalk(null)}
                style={styles.closeBtn}
                accessibilityLabel="Close video"
              >
                <X size={18} color="#0B2D6B" />
              </Pressable>
            </View>

            <View style={[styles.playerWrap, { height: modalVideoHeight }]}>
              {resolvedPlayer?.type === 'iframe' ? (
                <iframe
                  src={resolvedPlayer.src}
                  title={activeTalk.title}
                  style={{ width: '100%', height: '100%', border: 'none' }}
                  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                  allowFullScreen
                />
              ) : resolvedPlayer?.type === 'video' ? (
                <video
                  src={resolvedPlayer.src}
                  controls
                  autoPlay
                  playsInline
                  style={{ width: '100%', height: '100%', backgroundColor: '#000000' }}
                />
              ) : null}
            </View>

            {activeTalk.description ? (
              <DescriptionList
                description={activeTalk.description}
                style={styles.modalDesc}
                containerStyle={styles.modalDescriptionList}
              />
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
  card: {
    borderRadius: 22,
    overflow: 'hidden',
  },
  thumbWrap: {
    width: '100%',
    height: 205,
    backgroundColor: '#0B2D6B',
    position: 'relative',
  },
  fallbackBanner: {
    width: '100%',
    height: '100%',
    alignItems: 'center',
    justifyContent: 'center',
  },
  thumbOverlay: {
    ...StyleSheet.absoluteFillObject,
    backgroundColor: 'rgba(7, 29, 73, 0.24)',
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
  body: {
    padding: 24,
    flex: 1,
  },
  datePill: {
    alignSelf: 'flex-start',
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    backgroundColor: '#EFF6FF',
    borderWidth: 1,
    borderColor: '#BFDBFE',
    paddingVertical: 4,
    paddingHorizontal: 11,
    borderRadius: 999,
    marginBottom: 12,
  },
  dateText: {
    fontSize: 12,
    fontWeight: '700',
    color: '#1D4ED8',
  },
  title: {
    fontSize: 19,
    lineHeight: 26,
    fontWeight: '800',
    color: '#0B2D6B',
    fontFamily: "'Plus Jakarta Sans', 'Inter', sans-serif",
    marginBottom: 8,
  },
  description: {
    fontSize: 14.5,
    lineHeight: 23,
    color: '#334155',
  },
  descriptionList: { marginTop: 0, marginBottom: 20 },
  actionsRow: {
    marginTop: 'auto',
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
  },
  watchBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 7,
    paddingVertical: 10,
    paddingHorizontal: 18,
    borderRadius: 11,
  },
  watchBtnText: {
    color: '#FFFFFF',
    fontSize: 13.5,
    fontWeight: '700',
  },
  extBtn: {
    width: 40,
    height: 40,
    borderRadius: 11,
    backgroundColor: '#FFFFFF',
    borderWidth: 1,
    borderColor: '#BFDBFE',
    alignItems: 'center',
    justifyContent: 'center',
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
    gap: 14,
    marginBottom: 14,
  },
  modalTitleCol: {
    flex: 1,
  },
  modalDate: {
    fontSize: 12.5,
    fontWeight: '700',
    color: '#2563EB',
    textTransform: 'uppercase',
    letterSpacing: 0.7,
    marginBottom: 4,
  },
  modalTitle: {
    fontSize: 20,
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
  playerWrap: {
    width: '100%',
    borderRadius: 16,
    overflow: 'hidden',
    backgroundColor: '#071D49',
    marginBottom: 14,
  },
  modalDesc: {
    fontSize: 14.5,
    lineHeight: 23,
    color: '#334155',
  },
  modalDescriptionList: { marginTop: 0 },
});
