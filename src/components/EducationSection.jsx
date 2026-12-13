import React from 'react';
import { Image, StyleSheet, Text, View } from 'react-native';
import { Calendar, GraduationCap } from 'lucide-react';
import SectionHeader from './SectionHeader';
import EmptySheetState from './EmptySheetState';
import { css } from '../utils/rnCss';

export default function EducationSection({ education, loading, error }) {
  return (
    <View nativeID="education" style={[styles.section, css('pf-section-ice')]}>
      <View style={styles.container}>
        <SectionHeader eyebrow="Academic Background" title="Education" />

        {education.length === 0 ? (
          <EmptySheetState loading={loading} error={error} tabName="Education" />
        ) : (
          <View style={css('pf-grid-2')}>
            {education.map((edu) => (
              <View key={edu.id} style={[styles.card, css('pf-card')]}>
                <View style={styles.row}>
                  {edu.logo ? (
                    <View style={styles.logoFrame}>
                      <Image
                        source={{ uri: edu.logo }}
                        style={styles.logo}
                        resizeMode="contain"
                        accessibilityLabel={edu.institutionName}
                      />
                    </View>
                  ) : (
                    <View style={styles.iconBox}>
                      <GraduationCap size={22} color="#FFFFFF" />
                    </View>
                  )}

                  <View style={styles.textCol}>
                    {edu.institutionName ? (
                      <Text style={styles.institution}>{edu.institutionName}</Text>
                    ) : null}
                    {edu.degreeName ? (
                      <Text style={styles.degree}>{edu.degreeName}</Text>
                    ) : null}
                    {edu.period ? (
                      <View style={styles.periodPill}>
                        <Calendar size={12} color="#1D4ED8" />
                        <Text style={styles.periodText}>{edu.period}</Text>
                      </View>
                    ) : null}
                  </View>
                </View>
              </View>
            ))}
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
  card: {
    borderRadius: 20,
    padding: 24,
    borderTopWidth: 4,
    borderTopColor: '#1D4ED8',
  },
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 16,
  },
  logoFrame: {
    width: 60,
    height: 60,
    borderRadius: 14,
    backgroundColor: '#F8FBFF',
    borderWidth: 1,
    borderColor: '#DBEAFE',
    padding: 6,
    alignItems: 'center',
    justifyContent: 'center',
  },
  logo: {
    width: '100%',
    height: '100%',
  },
  iconBox: {
    width: 54,
    height: 54,
    borderRadius: 14,
    backgroundColor: '#1D4ED8',
    alignItems: 'center',
    justifyContent: 'center',
  },
  textCol: {
    flex: 1,
    gap: 4,
  },
  institution: {
    fontSize: 18.5,
    fontWeight: '800',
    color: '#0B2D6B',
    fontFamily: "'Plus Jakarta Sans', 'Inter', sans-serif",
  },
  degree: {
    fontSize: 15,
    fontWeight: '700',
    color: '#2563EB',
  },
  periodPill: {
    alignSelf: 'flex-start',
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    backgroundColor: '#EFF6FF',
    borderWidth: 1,
    borderColor: '#BFDBFE',
    paddingVertical: 4,
    paddingHorizontal: 10,
    borderRadius: 999,
    marginTop: 6,
  },
  periodText: {
    fontSize: 12,
    fontWeight: '700',
    color: '#1E3A8A',
  },
});
