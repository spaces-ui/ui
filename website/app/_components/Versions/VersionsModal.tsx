import * as React from 'react';
import { Div, ModalPage, ModalPageHeader, PanelSpinner, SimpleCell } from '@spaces-ui/ui';
import semverRcompare from 'semver/functions/rcompare';
import useSWR, { preload } from 'swr';

interface VersionsProps {
  error?: boolean | undefined;
  data?: string[] | undefined;
}

interface PackageInfoProps {
  versions: Record<string, unknown>;
}

function filterPrereleaseVersion(version: string) {
  return !version.includes('-');
}

function processData(data?: PackageInfoProps) {
  if (!data) {
    return null;
  }
  return Object.keys(data.versions).filter(filterPrereleaseVersion).sort(semverRcompare);
}

interface VersionsModalProps extends VersionsProps {
  open: boolean;
  setOpen: (open: boolean) => void;
}

export function VersionsModal({ open, setOpen }: VersionsModalProps) {
  return (
    <ModalPage
      open={open}
      id="versions-modal"
      header={<ModalPageHeader>Версії</ModalPageHeader>}
      onClose={() => setOpen(false)}
      height="640px"
    >
      <VersionsModalInner />
    </ModalPage>
  );
}

const url = 'https://registry.npmjs.org/@spaces-ui/ui';

const fetcher = (url: string) =>
  fetch(url, {
    method: 'GET',
    headers: {
      Accept: 'application/vnd.npm.install-v1+json',
    },
  }).then((res) => res.json());

export function preloadVersionsModal() {
  void preload(url, fetcher);
}

function VersionsModalInner() {
  const { data: dataRaw, error } = useSWR<PackageInfoProps, Error>(url, fetcher);

  const data = React.useMemo(() => processData(dataRaw), [dataRaw]);

  if (error) {
    return <Div>Сталася помилка</Div>;
  }

  if (!data) {
    return <PanelSpinner visibilityDelay={500} />;
  }

  return data.map((version) => (
    <SimpleCell
      key={version}
      href={`https://spaces-ui.github.io/ui/${version}${location.hash}`}
      target="_blank"
    >
      {version}
    </SimpleCell>
  ));
}
