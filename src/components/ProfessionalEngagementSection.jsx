import React from 'react';
import { Image, Linking, Pressable, StyleSheet, Text, View } from 'react-native';
import { ExternalLink } from 'lucide-react';
import SectionHeader from './SectionHeader';
import EmptySheetState from './EmptySheetState';
import FormattedText from './FormattedText';
import { css } from '../utils/rnCss';

export default function ProfessionalEngagementSection({ engagements, loading, error }) {
  return (
    <View
      nativeID="professional-engagement"
      style={[styles.section, css('pf-section-white')]}
    >
      <View style={styles.container}>
        <SectionHeader title="Professional Engagement" />

        {engagements.length === 0 ? (
          <EmptySheetState
            loading={loading}
            error={error}
            tabName="Professional Engagement"
          />
        ) : (
          <View style={css('pf-grid-3')}>
            {engagements.map((engagement) => (
              <View
                key={engagement.id}
                style={[styles.card, css('pf-card')]}
              >
                {engagement.title ? (
                  <Text style={styles.title}>{engagement.title}</Text>
                ) : null}
                {engagement.description ? (
                  <FormattedText style={styles.description}>
                    {engagement.description}
                  </FormattedText>
                ) : null}
                {engagement.photos.length > 0 ? (
                  <View style={styles.photos}>
                    {engagement.photos.map((photo, index) => (
                      <Image
                        key={`${photo}-${index}`}
                        source={{ uri: photo }}
                        style={styles.photo}
                        resizeMode="cover"
                        accessibilityLabel={engagement.title || 'Professional engagement photo'}
                      />
                    ))}
                  </View>
                ) : null}
                {engagement.videoLink ? (
                  <Pressable
                    onPress={() => Linking.openURL(engagement.videoLink)}
                    style={styles.videoLink}
                    accessibilityRole="link"
                    accessibilityLabel={`Watch video for ${engagement.title || 'professional engagement'}`}
                  >
                    <ExternalLink size={15} color="#1D4ED8" />
                    <Text style={styles.videoLinkText}>Watch video</Text>
                  </Pressable>
                ) : null}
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
    borderRadius: 18,
    padding: 18,
  },
  title: {
    fontSize: 17,
    lineHeight: 24,
    fontWeight: '700',
    color: '#0B2D6B',
    marginBottom: 14,
  },
  description: {
    fontSize: 14.5,
    lineHeight: 23,
    color: '#334155',
    textAlign: 'justify',
    marginBottom: 14,
  },
  photos: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 10,
  },
  photo: {
    flexGrow: 1,
    flexBasis: '45%',
    minWidth: 120,
    height: 150,
    borderRadius: 12,
    backgroundColor: '#EFF6FF',
  },
  videoLink: {
    alignSelf: 'flex-start',
    flexDirection: 'row',
    alignItems: 'center',
    gap: 7,
    marginTop: 14,
  },
  videoLinkText: {
    fontSize: 14,
    fontWeight: '700',
    color: '#1D4ED8',
  },
});
