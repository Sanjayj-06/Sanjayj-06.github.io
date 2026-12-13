import React from 'react';
import { StyleSheet, Text, View } from 'react-native';
import { Briefcase, Calendar, MapPin } from 'lucide-react';
import SectionHeader from './SectionHeader';
import { css } from '../utils/rnCss';

export default function ExperienceSection({ experiences }) {
  return (
    <View nativeID="experience" style={[styles.section, css('pf-section-white')]}>
      <View style={styles.container}>
        <SectionHeader
          eyebrow="Career & Roles"
          title="Experience"
          subtitle="Engineering, applied research, and industry internships building resilient software systems and user-focused products."
        />

        <View style={styles.timeline}>
          {experiences.map((exp, idx) => {
            const isLast = idx === experiences.length - 1;
            return (
              <View key={exp.id} style={styles.timelineRow}>
                {/* Left Timeline Spine */}
                <View style={styles.spineCol}>
                  <View style={styles.nodeCircle}>
                    <Briefcase size={15} color="#FFFFFF" />
                  </View>
                  {!isLast ? <View style={[styles.line, css('pf-timeline-line')]} /> : null}
                </View>

                {/* Experience Card */}
                <View style={[styles.card, css('pf-card')]}>
                  <View style={styles.cardHeader}>
                    <View style={styles.titleBlock}>
                      <View style={styles.typeBadge}>
                        <Text style={styles.typeText}>{exp.type}</Text>
                      </View>
                      <Text style={styles.role}>{exp.role}</Text>
                      <Text style={styles.org}>{exp.organization}</Text>
                    </View>

                    <View style={styles.metaBlock}>
                      <View style={styles.metaItem}>
                        <Calendar size={14} color="#2563EB" />
                        <Text style={styles.metaText}>{exp.duration}</Text>
                      </View>
                      <View style={styles.metaItem}>
                        <MapPin size={14} color="#64748B" />
                        <Text style={styles.metaTextMuted}>{exp.location}</Text>
                      </View>
                    </View>
                  </View>

                  <Text style={styles.summary}>{exp.summary}</Text>

                  <View style={styles.bulletsList}>
                    {exp.bullets.map((bullet, bIdx) => (
                      <View key={bIdx} style={styles.bulletRow}>
                        <View style={styles.bulletDot} />
                        <Text style={styles.bulletText}>{bullet}</Text>
                      </View>
                    ))}
                  </View>

                  <View style={styles.skillsRow}>
                    {exp.skills.map((skill) => (
                      <View key={skill} style={styles.skillChip}>
                        <Text style={styles.skillText}>{skill}</Text>
                      </View>
                    ))}
                  </View>
                </View>
              </View>
            );
          })}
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
  timeline: {
    gap: 24,
  },
  timelineRow: {
    flexDirection: 'row',
    alignItems: 'stretch',
    gap: 20,
  },
  spineCol: {
    alignItems: 'center',
    width: 38,
    paddingTop: 6,
  },
  nodeCircle: {
    width: 36,
    height: 36,
    borderRadius: 999,
    backgroundColor: '#1D4ED8',
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 4,
    borderColor: '#DBEAFE',
  },
  line: {
    flex: 1,
    width: 3,
    borderRadius: 999,
    marginTop: 8,
    minHeight: 36,
  },
  card: {
    flex: 1,
    borderRadius: 20,
    padding: 26,
    borderLeftWidth: 4,
    borderLeftColor: '#1D4ED8',
  },
  cardHeader: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
    gap: 14,
    marginBottom: 14,
  },
  titleBlock: {
    flex: 1,
    minWidth: 240,
  },
  typeBadge: {
    alignSelf: 'flex-start',
    backgroundColor: '#EFF6FF',
    borderWidth: 1,
    borderColor: '#BFDBFE',
    paddingVertical: 4,
    paddingHorizontal: 10,
    borderRadius: 999,
    marginBottom: 8,
  },
  typeText: {
    fontSize: 11.5,
    fontWeight: '700',
    color: '#1D4ED8',
    textTransform: 'uppercase',
    letterSpacing: 0.6,
  },
  role: {
    fontSize: 20,
    fontWeight: '800',
    color: '#0B2D6B',
    fontFamily: "'Plus Jakarta Sans', 'Inter', sans-serif",
  },
  org: {
    fontSize: 15.5,
    fontWeight: '700',
    color: '#2563EB',
    marginTop: 4,
  },
  metaBlock: {
    alignItems: 'flex-end',
    gap: 6,
  },
  metaItem: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
  },
  metaText: {
    fontSize: 13.5,
    fontWeight: '700',
    color: '#1E3A8A',
  },
  metaTextMuted: {
    fontSize: 13,
    fontWeight: '500',
    color: '#64748B',
  },
  summary: {
    fontSize: 15,
    lineHeight: 24,
    color: '#334155',
    marginBottom: 14,
  },
  bulletsList: {
    gap: 9,
    marginBottom: 18,
  },
  bulletRow: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    gap: 10,
  },
  bulletDot: {
    width: 6,
    height: 6,
    borderRadius: 999,
    backgroundColor: '#2563EB',
    marginTop: 9,
  },
  bulletText: {
    flex: 1,
    fontSize: 14.5,
    lineHeight: 23,
    color: '#475569',
  },
  skillsRow: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 8,
  },
  skillChip: {
    backgroundColor: '#EFF6FF',
    borderWidth: 1,
    borderColor: '#DBEAFE',
    paddingVertical: 5,
    paddingHorizontal: 12,
    borderRadius: 999,
  },
  skillText: {
    fontSize: 12.5,
    fontWeight: '600',
    color: '#1D4ED8',
  },
});
