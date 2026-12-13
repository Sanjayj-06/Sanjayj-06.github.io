import React from 'react';
import { Image, StyleSheet, Text, View } from 'react-native';
import { Briefcase, Calendar } from 'lucide-react';
import SectionHeader from './SectionHeader';
import EmptySheetState from './EmptySheetState';
import DescriptionList from './DescriptionList';
import { css } from '../utils/rnCss';

export default function ExperienceSection({ experiences, loading, error }) {
  return (
    <View nativeID="experience" style={[styles.section, css('pf-section-white')]}>
      <View style={styles.container}>
        <SectionHeader title="Experience" />

        {experiences.length === 0 ? (
          <EmptySheetState loading={loading} error={error} tabName="experience" />
        ) : (
          <View style={styles.timeline}>
            {experiences.map((exp, idx) => {
              const isLast = idx === experiences.length - 1;
              return (
                <View key={exp.id} style={styles.timelineRow}>
                  {/* Vertical Royal-Blue Timeline Spine */}
                  <View style={styles.spineCol}>
                    <View style={styles.nodeCircle}>
                      <Briefcase size={15} color="#FFFFFF" />
                    </View>
                    {!isLast ? <View style={[styles.line, css('pf-timeline-line')]} /> : null}
                  </View>

                  {/* Experience Card */}
                  <View style={[styles.card, css('pf-card')]}>
                    <View style={styles.headerRow}>
                      <View style={styles.leftGroup}>
                        {exp.companyLogo ? (
                          <View style={styles.logoFrame}>
                            <Image
                              source={{ uri: exp.companyLogo }}
                              style={styles.logo}
                              resizeMode="contain"
                              accessibilityLabel={exp.companyName}
                            />
                          </View>
                        ) : null}

                        <View style={styles.titleBlock}>
                          {exp.role ? <Text style={styles.role}>{exp.role}</Text> : null}
                          {exp.companyName ? (
                            <Text style={styles.company}>{exp.companyName}</Text>
                          ) : null}
                        </View>
                      </View>

                      {exp.period ? (
                        <View style={styles.periodPill}>
                          <Calendar size={13} color="#1D4ED8" />
                          <Text style={styles.periodText}>{exp.period}</Text>
                        </View>
                      ) : null}
                    </View>

                    {exp.description ? (
                      <DescriptionList
                        description={exp.description}
                        style={styles.description}
                        containerStyle={styles.descriptionList}
                      />
                    ) : null}
                  </View>
                </View>
              );
            })}
          </View>
        )}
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
    gap: 22,
  },
  timelineRow: {
    flexDirection: 'row',
    alignItems: 'stretch',
    gap: 18,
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
    minHeight: 32,
  },
  card: {
    flex: 1,
    borderRadius: 20,
    padding: 26,
    borderLeftWidth: 4,
    borderLeftColor: '#1D4ED8',
  },
  headerRow: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
    gap: 14,
  },
  leftGroup: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 14,
    flex: 1,
    minWidth: 220,
  },
  logoFrame: {
    width: 50,
    height: 50,
    borderRadius: 12,
    backgroundColor: '#F8FBFF',
    borderWidth: 1,
    borderColor: '#DBEAFE',
    padding: 5,
    alignItems: 'center',
    justifyContent: 'center',
  },
  logo: {
    width: '100%',
    height: '100%',
  },
  titleBlock: {
    flex: 1,
  },
  role: {
    fontSize: 19.5,
    fontWeight: '800',
    color: '#0B2D6B',
    fontFamily: "'Plus Jakarta Sans', 'Inter', sans-serif",
  },
  company: {
    fontSize: 15,
    fontWeight: '700',
    color: '#2563EB',
    marginTop: 3,
  },
  periodPill: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    backgroundColor: '#EFF6FF',
    borderWidth: 1,
    borderColor: '#BFDBFE',
    paddingVertical: 6,
    paddingHorizontal: 12,
    borderRadius: 999,
  },
  periodText: {
    fontSize: 12.5,
    fontWeight: '700',
    color: '#1E3A8A',
  },
  description: {
    fontSize: 15,
    lineHeight: 24,
    color: '#334155',
  },
  descriptionList: { marginTop: 14 },
});
