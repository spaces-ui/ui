import { CodeSandboxIcon, StackBlitzIcon } from '@spaces-ui/docs-theme';
import { Icon20ArrowRightLeftCornersOutline, Icon20BracketsSlashOutline } from '@spaces-ui/icons';
import { AdaptivityProvider, Button, Flex } from '@spaces-ui/ui';
import { ColorSchemePicker } from './ColorSchemePicker';
import { PlatformPicker } from './PlatformPicker/PlatformPicker';
import { ThemePicker } from './ThemePicker/ThemePicker';
import styles from './PlaygroundToolbar.module.css';

interface PlaygroundToolbarProps {
  code: string;
  codeVisible: boolean;
  setCodeVisible: (codeVisible: boolean) => void;
}

export function PlaygroundToolbar({ code, codeVisible, setCodeVisible }: PlaygroundToolbarProps) {
  const CodeExpandedIcon = codeVisible
    ? Icon20ArrowRightLeftCornersOutline
    : Icon20BracketsSlashOutline;

  return (
    <Flex align="center" gap="s" className={styles.root}>
      <AdaptivityProvider density="compact">
        <PlatformPicker className={styles.platformPicker} />
      </AdaptivityProvider>
      <AdaptivityProvider density="regular">
        <ThemePicker className={styles.themePicker} />
        <ColorSchemePicker />
        <Button
          size="s"
          mode="secondary"
          appearance="neutral"
          onClick={() =>
            void import('../externalSandbox/stackblitz').then((mod) => mod.openInStackBlitz(code))
          }
          before={<StackBlitzIcon />}
          aria-label="Відкрити в StackBlitz"
        />
        <Button
          size="s"
          mode="secondary"
          appearance="neutral"
          onClick={() =>
            void import('../externalSandbox/codesandbox').then((mod) => mod.openInCodeSandbox(code))
          }
          before={<CodeSandboxIcon />}
          aria-label="Відкрити в CodeSandbox"
        />
        <Button
          size="s"
          mode="secondary"
          appearance="neutral"
          onClick={() => setCodeVisible(!codeVisible)}
          before={<CodeExpandedIcon {...(codeVisible && { className: styles.rotateIcon })} />}
          aria-label={codeVisible ? 'Згорнути блок коду' : 'Розгорнути блок коду'}
        />
      </AdaptivityProvider>
    </Flex>
  );
}
