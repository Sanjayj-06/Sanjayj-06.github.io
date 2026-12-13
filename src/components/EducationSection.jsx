import React from 'react';
import { Image, StyleSheet, Text, View } from 'react-native';
import SectionHeader from './SectionHeader';
import EmptySheetState from './EmptySheetState';
import { css } from '../utils/rnCss';

export default function EducationSection({ education, loading, error }) {
  return (
    <View nativeID="education" style={[styles.section, css('pf-section-tint')]}>
      <View style={styles.container}>
        <SectionHeader title="Education" />

        {education.length === 0 ? (
          <EmptySheetState loading={loading} error={error} tabName="Education" />
        ) : (
          <View style={css('pf-grid-2')}>
            {education.map((edu) => (
              <View key={edu.id} style={[styles.card, css('pf-card')]}>
                <View style={styles.row}>
                  {edu.logo ? (
                    <Image
                      source={{ uri: edu.logo }}
                      style={styles.logo}
                      resizeMode="contain"
                      accessibilityLabel={edu.institutionName}
                    />
                  ) : null}

                  <View style={styles.textCol}>
                    {edu.institutionName ? (
                      <Text style={styles.institution}>{edu.institutionName}</Text>
                    ) : null}
                    {edu.degreeName ? (
                      <Text style={styles.degree}>{edu.degreeName}</Text>
                    ) : null}
                    {edu.period ? <Text style={styles.period}>{edu.period}</Text> : null}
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
    padding: 22,
  },
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 16,
  },
  logo: {
    width: 52,
    height: 52,
    borderRadius: 10,
    backgroundColor: '#F8FBFF',
    borderWidth: 1,
    borderColor: '#E2E8F0',
  },
  textCol: {
    flex: 1,
    gap: 3,
  },
  institution: {
    fontSize: 17.5,
    fontWeight: '700',
    color: '#0F295C',
    fontFamily: "'Plus Jakarta Sans', 'Inter', sans-serif",
  },
  degree: {
    fontSize: 14.5,
    fontWeight: '600',
    color: '#1D4ED8',
  },
  period: {
    fontSize: 13,
    fontWeight: '500',
    color: '#64748B',
    marginTop: 2,
  },
});
