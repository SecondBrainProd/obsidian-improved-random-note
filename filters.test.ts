import { test } from 'node:test';
import assert from 'node:assert/strict';
import { parseList, normalizeTag, hasAnyTag, matchesProperty, matchesAnyProperty } from './filters';

test('parseList trims and drops empty items', () => {
    assert.deepEqual(parseList(' #a, b ,, c, '), ['#a', 'b', 'c']);
    assert.deepEqual(parseList(''), []);
});

test('normalizeTag adds # and lower-cases', () => {
    assert.equal(normalizeTag('Idea'), '#idea');
    assert.equal(normalizeTag(' #Work/Meeting '), '#work/meeting');
});

test('hasAnyTag: exact match, with or without # and case-insensitive', () => {
    assert.equal(hasAnyTag(['#Idea'], ['idea'], false), true);
    assert.equal(hasAnyTag(['#idea'], ['#other'], false), false);
    assert.equal(hasAnyTag([], ['#idea'], true), false);
});

test('hasAnyTag: nested tags only when asked', () => {
    assert.equal(hasAnyTag(['#private/work'], ['#private'], true), true);
    assert.equal(hasAnyTag(['#private/work'], ['#private'], false), false);
    // a shared prefix is not nesting
    assert.equal(hasAnyTag(['#privateer'], ['#private'], true), false);
    // a child exclusion does not hit the parent
    assert.equal(hasAnyTag(['#private'], ['#private/work'], true), false);
});

test('matchesProperty: key only means the property is set', () => {
    assert.equal(matchesProperty({ draft: true }, 'draft'), true);
    assert.equal(matchesProperty({ Draft: true }, 'draft'), true);
    assert.equal(matchesProperty({ draft: false }, 'draft'), false);
    assert.equal(matchesProperty({ draft: null }, 'draft'), false);
    assert.equal(matchesProperty({ aliases: [] }, 'aliases'), false);
    assert.equal(matchesProperty({ aliases: ['x'] }, 'aliases'), true);
    assert.equal(matchesProperty({}, 'draft'), false);
    assert.equal(matchesProperty(undefined, 'draft'), false);
});

test('matchesProperty: key:value on scalars', () => {
    assert.equal(matchesProperty({ status: 'Done' }, 'status:done'), true);
    assert.equal(matchesProperty({ status: 'Done' }, 'Status : Done'), true);
    assert.equal(matchesProperty({ status: 'Doing' }, 'status:done'), false);
    assert.equal(matchesProperty({ rating: 5 }, 'rating:5'), true);
    assert.equal(matchesProperty({ archived: true }, 'archived:true'), true);
    assert.equal(matchesProperty({ archived: false }, 'archived:true'), false);
    assert.equal(matchesProperty({ status: null }, 'status:null'), false);
});

test('matchesProperty: key:value on lists and wikilinks', () => {
    assert.equal(matchesProperty({ type: ['book', 'Fiction'] }, 'type:fiction'), true);
    assert.equal(matchesProperty({ type: ['book', 'fiction'] }, 'type:poem'), false);
    assert.equal(matchesProperty({ up: '[[Poems]]' }, 'up:poems'), true);
    assert.equal(matchesProperty({ up: ['[[Poems|My poems]]'] }, 'up:poems'), true);
    assert.equal(matchesProperty({ up: '[[Poems]]' }, 'up:[[poems]]'), true);
});

test('matchesProperty: value may contain a colon', () => {
    assert.equal(matchesProperty({ time: '10:30' }, 'time:10:30'), true);
});

test('matchesAnyProperty: true when any spec matches', () => {
    const fm = { status: 'archived', draft: false };
    assert.equal(matchesAnyProperty(fm, ['draft', 'status:archived']), true);
    assert.equal(matchesAnyProperty(fm, ['draft', 'status:done']), false);
    assert.equal(matchesAnyProperty(fm, []), false);
});
