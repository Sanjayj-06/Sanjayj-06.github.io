import React from 'react';
import { StyleSheet, Text, View } from 'react-native';
import { Award, CheckCircle2, HeartHandshake, Users } from 'lucide-react';
import SectionHeader from './SectionHeader';
import { css } from '../utils/rnCss';

function getCategoryIcon(category) {
  if (category === 'Community Service') {
    return <HeartHandshake size={20} color="#FFFFFF" />;
  }
  if (category === 'Academic Service') {
    return <Award size={20} color="#FFFFFF" />;
  }
  return <Users size={20} color="#FFFFFF" />;
}

export default function LeadershipSection({ leadership }) {
  return (
    <View nativeID="leadership" style={[styles.section, css('pf-section-ice')]}>
      <View style={styles.container}>
        <SectionHeader
          eyebrow="Community & Governance"
          title="Leadership, Services & Experience"
          subtitle="Building engineering communities, mentoring student builders, and serving academic & technical organizations."
        />

        <View style={css('pf-grid-3')}>
          {leadership.map((item) => (
            <View key={item.id} style={[styles.card, css('pf-card')]}>
              <View style={styles.topRow}>
                <View style={styles.iconBadge}>{getCategoryIcon(item.category)}</View>
                <View style={styles.categoryPill}>
                  <Text style={styles.categoryText}>{item.category}</Text>
                </View>
              </View>

              <Text style={styles.role}>{item.role}</Text>
              <Text style={styles.org}>{item.organization}</Text>
              <Text style={styles.duration}>{item.duration}</Text>

              <View style={styles.impactBanner}>
                <Text style={styles.impactText}>{item.impact}</Text>
              </View>

              <Text style={styles.desc}>{item.description}</Text>

              <View style={styles.highlightsList}>
                {item.highlights.map((h, idx) => (
                  <View key={idx} style={styles.highlightRow}>
                    <CheckCircle2 size={15} color="#2563EB" style={styles.checkIcon} />
                    <Text style={styles.highlightText}>{h}</Text>
                  </View>
                ))}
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
  card: {
    borderRadius: 22,
    padding: 24,
    justifyContent: 'flex-start',
  },
  topRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: 18,
  },
  iconBadge: {
    width: 44,
    height: 44,
    borderRadius: 14,
    backgroundColor: '#1D4ED8',
    alignItems: 'center',
    justifyContent: 'center',
  },
  categoryPill: {
    backgroundColor: '#EFF6FF',
    borderWidth: 1,
    borderColor: '#BFDBFE',
    paddingVertical: 5,
    paddingHorizontal: 11,
    borderRadius: 999,
  },
  categoryText: {
    fontSize: 11.5,
    fontWeight: '700',
    color: '#1D4ED8',
  },
  role: {
    fontSize: 19,
    lineHeight: 26,
    fontWeight: '800',
    color: '#0B2D6B',
    fontFamily: "'Plus Jakarta Sans', 'Inter', sans-serif",
  },
  org: {
    fontSize: 14.5,
    fontWeight: '700',
    color: '#2563EB',
    marginTop: 4,
  },
  duration: {
    fontSize: 13,
    fontWeight: '600',
    color: '#64748B',
    marginTop: 4,
    marginBottom: 14,
  },
  impactBanner: {
    backgroundColor: '#EFF6FF',
    borderLeftWidth: 3,
    borderLeftColor: '#2563EB',
    paddingVertical: 9,
    paddingHorizontal: 12,
    borderRadius: 8,
    marginBottom: 14,
  },
  impactText: {
    fontSize: 13,
    fontWeight: '700',
    color: '#1E3A8A',
  },
  desc: {
    fontSize: 14.5,
    lineHeight: 23,
    color: '#475569',
    marginBottom: 16,
  },
  highlightsList: {
    gap: 10,
    marginTop: 'auto',
  },
  highlightRow: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    gap: 8,
  },
  checkIcon: {
    marginTop: 3,
  },
  highlightText: {
    flex: 1,
    fontSize: 13.5,
    lineHeight: 21,
    color: '#334155',
  },
});
