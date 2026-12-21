import {
  Icon24SmileOutline,
  Icon24VoiceOutline,
  Icon28SmileOutline,
  Icon28VoiceOutline,
} from '@spaces-ui/icons';
import {
  ComponentPlayground,
  type ComponentPlaygroundProps,
} from '@spaces-ui-e2e/playground-helpers';
import { usePlatform } from '../../hooks/usePlatform';
import { AdaptiveIconRenderer } from '../AdaptiveIconRenderer/AdaptiveIconRenderer';
import { WriteBarIcon } from '../WriteBarIcon/WriteBarIcon';
import { WriteBar, type WriteBarProps } from './WriteBar';

const WriteBarTestComponent = ({ value, ...restProps }: WriteBarProps) => {
  const platform = usePlatform();

  const SmileOutlineIcon = (
    <AdaptiveIconRenderer
      key="smile-icon"
      IconCompact={platform === 'ios' ? Icon28SmileOutline : Icon24SmileOutline}
      IconRegular={Icon28SmileOutline}
    />
  );

  const VoiceOutlineIcon = (
    <AdaptiveIconRenderer
      key="smile-icon"
      IconCompact={platform === 'ios' ? Icon28VoiceOutline : Icon24VoiceOutline}
      IconRegular={Icon28VoiceOutline}
    />
  );

  const stringValue = String(value);

  return (
    <WriteBar
      before={<WriteBarIcon mode="attach" count={5} />}
      inlineAfter={
        stringValue.length > 0 && (
          <WriteBarIcon label="Emoji and stickers">{SmileOutlineIcon}</WriteBarIcon>
        )
      }
      after={
        <>
          {stringValue.length === 0 && (
            <WriteBarIcon label="Emoji and stickers">{SmileOutlineIcon}</WriteBarIcon>
          )}
          {stringValue.length === 0 && (
            <WriteBarIcon label="Record a voice message">{VoiceOutlineIcon}</WriteBarIcon>
          )}
          {stringValue.length > 0 && <WriteBarIcon mode="send" />}
        </>
      }
      value={value}
      placeholder="Message"
      {...restProps}
    />
  );
};

export const WriteBarPlayground = (props: ComponentPlaygroundProps) => {
  return (
    <ComponentPlayground
      {...props}
      propSets={[
        {
          value: ['', 'Message'],
          shadow: [undefined, true],
        },
        {
          value: [''],
          placeholder: ['A very very very long placeholder'],
        },
      ]}
    >
      {(props: WriteBarProps) => <WriteBarTestComponent {...props} />}
    </ComponentPlayground>
  );
};

const WriteBarIosSmileIcon = (
  <WriteBarIcon label="Emoji and stickers">
    <Icon28SmileOutline />
  </WriteBarIcon>
);

export const WriteBarIosIconsPlayground = (props: ComponentPlaygroundProps) => {
  return (
    <ComponentPlayground
      {...props}
      propSets={[
        {
          value: ['', 'Message'],
        },
      ]}
    >
      {(props: WriteBarProps) => {
        const value = String(props.value);
        return (
          <WriteBar
            {...props}
            inlineAfter={value.length > 0 && WriteBarIosSmileIcon}
            after={
              <>
                {value.length === 0 && WriteBarIosSmileIcon}
                <WriteBarIcon disabled={!value.length} mode="send" />
              </>
            }
            placeholder="Message"
          />
        );
      }}
    </ComponentPlayground>
  );
};
