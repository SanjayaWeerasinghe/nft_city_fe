import { Matcher, MatchResponse, Node } from 'interweave';

class TagMatcher extends Matcher {
    match(string) {
        const result = string.match(/@/);

        if (!result) {
            return null;
        }

        return {
            extraProp: '@', 
        };
    }

    replaceWith(children, props) {
        return <span {...props}>{children}</span>;
    }

    asTag() {
        return 'span';
    }
}

export default TagMatcher