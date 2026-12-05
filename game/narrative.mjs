export function createNarrative(episode, context, commands) {
  const matches = condition => {
    if (!condition) return true;
    if (condition.player && condition.player !== context.player) return false;
    if (condition.scene && condition.scene !== context.scene) return false;
    if (condition.event && !context.hasEvent(condition.event)) return false;
    if (condition.choice && context.choice(condition.choice.id) !== condition.choice.value) return false;
    return true;
  };

  let id = episode.scene === context.scene
    ? episode.entries.find(entry => matches(entry.when))?.node
    : undefined;

  const current = () => Object.hasOwn(episode.nodes, id) ? episode.nodes[id] : null;

  function advance(route) {
    for (const name of route?.commands ?? []) {
      if (Object.hasOwn(commands, name)) commands[name]();
    }
    id = route?.next;
    return current();
  }

  return {
    current,
    currentId: () => id,
    options: () => (current()?.choices ?? []).filter(option => matches(option.when)),
    next() {
      const node = current();
      if (node && !node.choices?.length) return advance(node);
      return node;
    },
    choose(optionId) {
      const node = current();
      const option = node?.choices?.find(item => item.id === optionId && matches(item.when));
      if (!option) return node;
      context.choose(node.choiceKey, option.id);
      return advance(option);
    }
  };
}
