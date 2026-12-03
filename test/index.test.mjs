import test from 'node:test';
import assert from 'node:assert/strict';
import {
  canonicalProductUrl,
  normalizePlatform,
  parseProductLink,
} from '../src/index.mjs';

test('normalizePlatform handles common aliases', () => {
  assert.equal(normalizePlatform('WEIDIAN'), 'weidian');
  assert.equal(normalizePlatform('micro'), 'weidian');
  assert.equal(normalizePlatform('tmall'), 'taobao');
  assert.equal(normalizePlatform('ali1688'), '1688');
  assert.equal(normalizePlatform('unknown'), null);
});

test('parseProductLink resolves direct Taobao, Tmall, Weidian, and 1688 URLs', () => {
  assert.deepEqual(parseProductLink('https://item.taobao.com/item.htm?id=748291034512&spm=a1z10'), {
    platform: 'taobao',
    itemId: '748291034512',
    canonicalUrl: 'https://item.taobao.com/item.htm?id=748291034512',
  });

  assert.deepEqual(parseProductLink('https://detail.tmall.com/item.htm?id=819203948123'), {
    platform: 'taobao',
    itemId: '819203948123',
    canonicalUrl: 'https://item.taobao.com/item.htm?id=819203948123',
  });

  assert.deepEqual(parseProductLink('https://shop123456.v.weidian.com/item.html?itemID=7281920341'), {
    platform: 'weidian',
    itemId: '7281920341',
    canonicalUrl: 'https://weidian.com/item.html?itemID=7281920341',
  });

  assert.deepEqual(parseProductLink('https://detail.1688.com/offer/812345678901.html'), {
    platform: '1688',
    itemId: '812345678901',
    canonicalUrl: 'https://detail.1688.com/offer/812345678901.html',
  });
});

test('parseProductLink resolves wrapped and query/path shopping-agent URLs', () => {
  assert.deepEqual(
    parseProductLink(
      'https://www.superbuy.com/en/page/buy/?url=https%3A%2F%2Fweidian.com%2Fitem.html%3FitemID%3D7281920341',
    ),
    {
      platform: 'weidian',
      itemId: '7281920341',
      canonicalUrl: 'https://weidian.com/item.html?itemID=7281920341',
      agentSlug: 'superbuy',
    },
  );

  assert.deepEqual(
    parseProductLink('https://cnfans.com/product?id=812345678901&platform=ALI_1688'.replace('ALI_1688', '1688')),
    {
      platform: '1688',
      itemId: '812345678901',
      canonicalUrl: 'https://detail.1688.com/offer/812345678901.html',
      agentSlug: 'cnfans',
    },
  );

  assert.deepEqual(parseProductLink('https://oopbuy.com/product/weidian/7281920341'), {
    platform: 'weidian',
    itemId: '7281920341',
    canonicalUrl: 'https://weidian.com/item.html?itemID=7281920341',
    agentSlug: 'oopbuy',
  });

  assert.deepEqual(parseProductLink('https://www.cssbuy.com/item-micro-7281920341.html'), {
    platform: 'weidian',
    itemId: '7281920341',
    canonicalUrl: 'https://weidian.com/item.html?itemID=7281920341',
    agentSlug: 'cssbuy',
  });

  assert.deepEqual(
    parseProductLink(
      'https://www.sugargoo.com/#/home/productDetail?productLink=https%3A%2F%2Fitem.taobao.com%2Fitem.htm%3Fid%3D748291034512',
    ),
    {
      platform: 'taobao',
      itemId: '748291034512',
      canonicalUrl: 'https://item.taobao.com/item.htm?id=748291034512',
      agentSlug: 'sugargoo',
    },
  );
});

test('parseProductLink rejects non-product or malformed URLs', () => {
  assert.equal(parseProductLink(''), null);
  assert.equal(parseProductLink('https://example.com/item?id=123456'), null);
  assert.equal(parseProductLink('https://weidian.com/item.html?itemID=abc'), null);
  assert.equal(canonicalProductUrl('1688', '99999'), 'https://detail.1688.com/offer/99999.html');
});
