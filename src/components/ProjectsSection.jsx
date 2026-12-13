import React from 'react';
import { Image, Linking, Pressable, StyleSheet, Text, View } from 'react-native';
import { ArrowUpRight, FolderGit2 } from 'lucide-react';
import SectionHeader from './SectionHeader';
import EmptySheetState from './EmptySheetState';
import DescriptionList from './DescriptionList';
import { css } from '../utils/rnCss';

export default function ProjectsSection({ projects, loading, error }) {
  return (
    <View nativeID="projects" style={[styles.section, css('pf-section-white')]}>
      <View style={styles.container}>
        <SectionHeader title="Projects" />

        {projects.length === 0 ? (
          <EmptySheetState loading={loading} error={error} tabName="Project" />
        ) : (
          <View style={css('pf-grid-2')}>
            {projects.map((project) => (
              <View key={project.id} style={[styles.card, css('pf-card')]}>
                {project.images.length > 0 ? (
                  <View style={styles.imageWrap}>
                    <Image
                      source={{ uri: project.images[0] }}
                      style={styles.image}
                      resizeMode="cover"
                      accessibilityLabel={project.name || 'Project preview'}
                    />
                  </View>
                ) : (
                  <View style={styles.topAccent} />
                )}

                <View style={styles.body}>
                  {project.name ? <Text style={styles.title}>{project.name}</Text> : null}

                  {project.description ? (
                    <DescriptionList
                      description={project.description}
                      style={styles.description}
                      containerStyle={styles.descriptionList}
                    />
                  ) : null}

                  {project.repoLink ? (
                    <View style={styles.actionsRow}>
                      <Pressable
                        onPress={() => Linking.openURL(project.repoLink)}
                        style={[styles.repoBtn, css('pf-btn-primary')]}
                      >
                        <FolderGit2 size={15} color="#FFFFFF" />
                        <Text style={styles.repoBtnText}>View Repository</Text>
                        <ArrowUpRight size={14} color="#FFFFFF" />
                      </Pressable>
                    </View>
                  ) : null}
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
    borderRadius: 22,
    overflow: 'hidden',
  },
  topAccent: {
    height: 4,
    width: '100%',
    backgroundColor: '#2563EB',
  },
  imageWrap: {
    width: '100%',
    height: 210,
    backgroundColor: '#EFF6FF',
    borderBottomWidth: 1,
    borderBottomColor: '#DBEAFE',
  },
  image: {
    width: '100%',
    height: '100%',
  },
  body: {
    padding: 24,
    flex: 1,
  },
  title: {
    flex: 1,
    fontSize: 19.5,
    lineHeight: 26,
    fontWeight: '800',
    color: '#0B2D6B',
    fontFamily: "'Plus Jakarta Sans', 'Inter', sans-serif",
    marginBottom: 12,
  },
  description: {
    fontSize: 15,
    lineHeight: 24,
    color: '#334155',
  },
  descriptionList: { marginTop: 0, marginBottom: 20 },
  actionsRow: {
    marginTop: 'auto',
    flexDirection: 'row',
  },
  repoBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 7,
    paddingVertical: 10,
    paddingHorizontal: 18,
    borderRadius: 11,
  },
  repoBtnText: {
    fontSize: 13.5,
    fontWeight: '700',
    color: '#FFFFFF',
  },
});
