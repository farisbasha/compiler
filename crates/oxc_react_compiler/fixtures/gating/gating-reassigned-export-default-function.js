// @gating
import {memo} from 'react';

export default function Component(props) {
  return <div>{props.value}</div>;
}

// The default export follows the reassignment, so it must stay a live binding.
Component = memo(Component);

export const FIXTURE_ENTRYPOINT = {
  fn: Component,
  params: [{value: 1}],
  sequentialRenders: [{value: 1}, {value: 1}, {value: 2}],
};
