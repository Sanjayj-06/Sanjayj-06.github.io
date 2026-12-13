import React, { useState } from 'react';
import { Linking, Pressable, StyleSheet, Text, View, useWindowDimensions } from 'react-native';
import { ExternalLink, Play, X } from 'lucide-react';
import SectionHeader from './SectionHeader';
import EmptySheetState from './EmptySheetState';
import { resolveVideoPlayer } from '../services/googleSheetService';
import { css } from '../utils/rnCss';

export default function TalksSection({ talks, loading, error }) {
  const [activeTalk, setActiveTalk] = useState(null);
  const { width } = useWindowDimensions();
  const modalVideoHeight = width < 640 ? 220 : 410;

  const resolvedPlayer = activeTalk ? resolveVideoPlayer(activeTalk.videoLink) : null;

  return (
    <View nativeID="talks" style={[styles.section, css('pf-section-tint')]}>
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
                  {player.type === 'video' ? (
                    <Pressable
                      onPress={() => setActiveTalk(talk)}
                      style={styles.videoPreviewWrap}
                    >
                      <video
                        src={player.src}
                        muted
                        playsInline
                        preload="metadata"
                        style={{ width: '100%', height: '100%', objectFit: 'cover' }}
                      />
                      <View style={styles.playOverlay}>
                        <View style={styles.playCircle}>
                          <Play size={20} color="#FFFFFF" fill="#FFFFFF" />
                        </View>
                      </View>
                    </Pressable>
                  ) : null}

                  <View style={styles.body}>
                    {talk.monthYear ? (
                      <Text style={styles.date}>{talk.monthYear}</Text>
                    ) : null}
                    {talk.title ? <Text style={styles.title}>{talk.title}</Text> : null}
                    {talk.description ? (
                      <Text style={styles.description}>{talk.description}</Text>
                    ) : null}

                    {talk.videoLink ? (
                      <View style={styles.actionsRow}>
                        <Pressable
                          onPress={() => setActiveTalk(talk)}
                          style={[styles.watchBtn, css('pf-btn-blue')]}
                        >
                          <Play size={14} color="#FFFFFF" fill="#FFFFFF" />
                          <Text style={styles.watchBtnText}>Watch Video</Text>
                        </Pressable>

                        <Pressable
                          onPress={() => Linking.openURL(talk.videoLink)}
                          style={[styles.extBtn, css('pf-pill')]}
                        >
                          <ExternalLink size={14} color="#1D4ED8" />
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
                <X size={18} color="#0F295C" />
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
              <Text style={styles.modalDesc}>{activeTalk.description}</Text>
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
  card: {
    borderRadius: 14,
    overflow: 'hidden',
  },
  videoPreviewWrap: {
    width: '100%',
    height: 195,
    backgroundColor: '#0F295C',
    position: 'relative',
  },
  playOverlay: {
    ...StyleSheet.absoluteFillObject,
    backgroundColor: 'rgba(15, 41, 92, 0.28)',
    alignItems: 'center',
    justifyContent: 'center',
  },
  playCircle: {
    width: 48,
    height: 48,
    borderRadius: 999,
    backgroundColor: '#1D4ED8',
    alignItems: 'center',
    justifyContent: 'center',
    paddingLeft: 3,
  },
  body: {
    padding: 22,
    flex: 1,
  },
  date: {
    fontSize: 12.5,
    fontWeight: '600',
    color: '#1D4ED8',
    marginBottom: 6,
  },
  title: {
    fontSize: 18,
    lineHeight: 25,
    fontWeight: '700',
    color: '#0F295C',
    fontFamily: "'Plus Jakarta Sans', 'Inter', sans-serif",
    marginBottom: 8,
  },
  description: {
    fontSize: 14.5,
    lineHeight: 23,
    color: '#334155',
    marginBottom: 18,
  },
  actionsRow: {
    marginTop: 'auto',
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  watchBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 7,
    paddingVertical: 9,
    paddingHorizontal: 16,
    borderRadius: 8,
  },
  watchBtnText: {
    color: '#FFFFFF',
    fontSize: 13.5,
    fontWeight: '600',
  },
  extBtn: {
    width: 36,
    height: 36,
    borderRadius: 8,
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
    maxWidth: 800,
    width: '100%',
    backgroundColor: '#FFFFFF',
    borderRadius: 16,
    padding: 22,
    borderWidth: 1,
    borderColor: '#DBEAFE',
  },
  modalHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
    gap: 12,
    marginBottom: 14,
  },
  modalTitleCol: {
    flex: 1,
  },
  modalDate: {
    fontSize: 12.5,
    fontWeight: '600',
    color: '#1D4ED8',
    marginBottom: 3,
  },
  modalTitle: {
    fontSize: 19,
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
  playerWrap: {
    width: '100%',
    borderRadius: 10,
    overflow: 'hidden',
    backgroundColor: '#0F295C',
    marginBottom: 14,
  },
  modalDesc: {
    fontSize: 14.5,
    lineHeight: 22,
    color: '#334155',
  },
});
