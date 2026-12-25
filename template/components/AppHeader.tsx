import { Appbar } from 'react-native-paper';

type Props = {
  title: string;
  onBack?: () => void;
  testID?: string;
};

export function AppHeader({ title, onBack, testID }: Props) {
  return (
    <Appbar.Header>
      {onBack && <Appbar.BackAction onPress={onBack} />}
      <Appbar.Content testID={testID} title={title} />
    </Appbar.Header>
  );
}
