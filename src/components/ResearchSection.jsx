import React from 'react';
import { Linking, Pressable, StyleSheet, Text, View } from 'react-native';
import { BookOpen, Code2, ExternalLink, Presentation } from 'lucide-react';
import SectionHeader from './SectionHeader';
import { css } from '../utils/rnCss';

export default function ResearchSection({ research }) {
  return (
    <View nativeID="research" style={[styles.section, css('pf-section-white')]}>
      <View style={styles.container}>
        <SectionHeader
          eyebrow="Scholarship & Dissemination"
          title="Research & Presentations"
          subtitle="Peer-reviewed papers, conference presentations, and applied systems investigations."
        />

        <View style={styles.list}>
          {research.map((item, index) => (
            <View key={item.id} style={[styles.card, css('pf-card')]}>
              <View style={styles.topRow}>
                <View style={styles.badgesRow}>
                  <View style={styles.indexBadge}>
                    <Text style={styles.indexText}>0{index + 1}</Text>
                  </View>
                  <View style={styles.typePill}>
                    <Text style={styles.typeText}>{item.type}</Text>
                  </View>
                  <View style={styles.yearPill}>
                    <Text style={styles.yearText}>{item.year}</Text>
                  </View>
                </View>
              </View>

              <Text style={styles.title}>{item.title}</Text>
              <Text style={styles.venue}>{item.venue}</Text>
              <Text style={styles.authors}>Authors: {item.authors}</Text>
              <Text style={styles.abstract}>{item.abstract}</Text>

              <View style={styles.actionsRow}>
                {item.links.paper ? (
                  <Pressable
                    onPress={() => Linking.openURL(item.links.paper)}
                    style={[styles.actionBtn, styles.actionBtnPrimary]}
                  >
                    <BookOpen size={15} color="#FFFFFF" />
                    <Text style={styles.actionBtnPrimaryText}>Read Paper</Text>
                  </Pressable>
                ) : null}

                {item.links.slides ? (
                  <Pressable
                    onPress={() => Linking.openURL(item.links.slides)}
                    style={[styles.actionBtn, styles.actionBtnOutline]}
                  >
                    <Presentation size={15} color="#1D4ED8" />
                    <Text style={styles.actionBtnOutlineText}>Slides</Text>
                  </Pressable>
                ) : null}

                {item.links.code ? (
                  <Pressable
                    onPress={() => Linking.openURL(item.links.code)}
                    style={[styles.actionBtn, styles.actionBtnOutline]}
                  >
                    <Code2 size={15} color="#1D4ED8" />
                    <Text style={styles.actionBtnOutlineText}>Code</Text>
                    <ExternalLink size={13} color="#1D4ED8" />
                  </Pressable>
                ) : null}
              </View>
            </View>
          ))}
        </View>
      </View>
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
    borderRadius: 22,
    padding: 26,
  },
  topRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 14,
  },
  badgesRow: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    alignItems: 'center',
    gap: 10,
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
  typePill: {
    backgroundColor: '#EFF6FF',
    borderWidth: 1,
    borderColor: '#BFDBFE',
    paddingVertical: 4,
    paddingHorizontal: 12,
    borderRadius: 999,
  },
  typeText: {
    fontSize: 12,
    fontWeight: '700',
    color: '#1D4ED8',
  },
  yearPill: {
    backgroundColor: '#F1F5F9',
    paddingVertical: 4,
    paddingHorizontal: 10,
    borderRadius: 999,
  },
  yearText: {
    fontSize: 12,
    fontWeight: '700',
    color: '#334155',
  },
  title: {
    fontSize: 21,
    lineHeight: 29,
    fontWeight: '800',
    color: '#0B2D6B',
    fontFamily: "'Plus Jakarta Sans', 'Inter', sans-serif",
    marginBottom: 8,
  },
  venue: {
    fontSize: 14.5,
    fontWeight: '700',
    color: '#2563EB',
    marginBottom: 4,
  },
  authors: {
    fontSize: 13.5,
    fontWeight: '600',
    color: '#64748B',
    marginBottom: 12,
  },
  abstract: {
    fontSize: 15,
    lineHeight: 24,
    color: '#334155',
    marginBottom: 18,
  },
  actionsRow: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 10,
  },
  actionBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 7,
    paddingVertical: 9,
    paddingHorizontal: 16,
    borderRadius: 10,
  },
  actionBtnPrimary: {
    backgroundColor: '#1D4ED8',
  },
  actionBtnPrimaryText: {
    color: '#FFFFFF',
    fontSize: 13.5,
    fontWeight: '700',
  },
  actionBtnOutline: {
    backgroundColor: '#EFF6FF',
    borderWidth: 1,
    borderColor: '#BFDBFE',
  },
  actionBtnOutlineText: {
    color: '#1D4ED8',
    fontSize: 13.5,
    fontWeight: '700',
  },
});
