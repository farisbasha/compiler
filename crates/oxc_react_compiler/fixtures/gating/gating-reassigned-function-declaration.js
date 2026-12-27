// @gating
import {memo} from 'react';

function Component(props) {
  return <div>{props.value}</div>;
}

// The gated replacement of `Component` must stay assignable.
Component = memo(Component);

export const FIXTURE_ENTRYPOINT = {
  fn: Component,
  params: [{value: 1}],
  sequentialRenders: [{value: 1}, {value: 1}, {value: 2}],
};
