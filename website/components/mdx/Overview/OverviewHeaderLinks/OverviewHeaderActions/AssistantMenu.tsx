import { Icon20CopyOutline } from '@spaces-ui/icons';
import { Box, ButtonGroup } from '@spaces-ui/ui';
import { ActionLink } from './ActionLink/ActionLink';
import { CopyAction } from './CopyAction/CopyAction';
import {
  Icon20ChatGPT,
  Icon20Claude,
  Icon20ClaudeCode,
  Icon20Codex,
  Icon20Markdown,
  Icon20OpenCode,
} from './icons/AssistantIcons';

const prefixQuestion = 'Використовуй цю сторінку для моїх запитань:';

function createAssistantUrl(baseUrl: string, question: string) {
  const url = new URL(baseUrl);
  url.searchParams.set('q', question);
  return url.toString();
}

export function AssistantMenu({ pageUrl, mdxUrl }: { pageUrl: string; mdxUrl: string }) {
  const question = `${prefixQuestion} ${pageUrl}`;
  return (
    <Box padding="s">
      <ButtonGroup mode="vertical" gap="none">
        <CopyAction label="Скопіювати посилання" text={pageUrl} Icon={Icon20CopyOutline} />
        <ActionLink label="Відкрити як markdown" href={mdxUrl} Icon={Icon20Markdown} />
        <ActionLink
          label="Відкрити в ChatGPT ↗"
          href={createAssistantUrl('https://chatgpt.com/', question)}
          Icon={Icon20ChatGPT}
          external
        />
        <ActionLink
          label="Відкрити в Claude ↗"
          href={createAssistantUrl('https://claude.ai/new', question)}
          Icon={Icon20Claude}
          external
        />
        <CopyAction
          label="Скопіювати команду Claude Code"
          text={`claude "${question}"`}
          Icon={Icon20ClaudeCode}
        />
        <CopyAction
          label="Скопіювати команду Codex"
          text={`codex "${question}"`}
          Icon={Icon20Codex}
        />
        <CopyAction
          label="Скопіювати команду OpenCode"
          text={`opencode run "${question}"`}
          Icon={Icon20OpenCode}
        />
      </ButtonGroup>
    </Box>
  );
}
