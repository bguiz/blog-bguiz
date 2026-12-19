const cheerio = require('cheerio');
const minify = require('../utils/minify.js');
const slugify = require('slugify');

module.exports = function(value, outputPath) {
  if (typeof outputPath !== 'string' ||
    outputPath.endsWith('.html')) {
    if (!/<main(?=[\s/>])/i.test(value) ||
      !/<article(?=[\s/>])/i.test(value) ||
      !/<(?:img|h2|h3|iframe)(?=[\s/>])/i.test(value)) {
      return value;
    }

    const $ = cheerio.load(value);

    $('main article img').each((index, element) => {
      const image = $(element);
      image.attr('loading', 'lazy');
      if (image.attr('title') !== undefined) {
        const caption = $('<figcaption></figcaption>').html(image.attr('title'));
        image.removeAttr('title');
        image.replaceWith($('<figure></figure>').append(image.clone(), caption));
      }
    });

    $('main article h2, main article h3').each((index, element) => {
      const heading = $(element);
      const headingSlug = slugify(heading.text().toLowerCase());
      const anchor = $('<a></a>')
        .attr('href', `#heading-${headingSlug}`)
        .addClass('heading-permalink')
        .html(minify(`
        <span class="visually-hidden"> permalink</span>
        <svg fill="currentColor" aria-hidden="true" focusable="false" width="1em" height="1em" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24">
          <path d="M9.199 13.599a5.99 5.99 0 0 0 3.949 2.345 5.987 5.987 0 0 0 5.105-1.702l2.995-2.994a5.992 5.992 0 0 0 1.695-4.285 5.976 5.976 0 0 0-1.831-4.211 5.99 5.99 0 0 0-6.431-1.242 6.003 6.003 0 0 0-1.905 1.24l-1.731 1.721a.999.999 0 1 0 1.41 1.418l1.709-1.699a3.985 3.985 0 0 1 2.761-1.123 3.975 3.975 0 0 1 2.799 1.122 3.997 3.997 0 0 1 .111 5.644l-3.005 3.006a3.982 3.982 0 0 1-3.395 1.126 3.987 3.987 0 0 1-2.632-1.563A1 1 0 0 0 9.201 13.6zm5.602-3.198a5.99 5.99 0 0 0-3.949-2.345 5.987 5.987 0 0 0-5.105 1.702l-2.995 2.994a5.992 5.992 0 0 0-1.695 4.285 5.976 5.976 0 0 0 1.831 4.211 5.99 5.99 0 0 0 6.431 1.242 6.003 6.003 0 0 0 1.905-1.24l1.723-1.723a.999.999 0 1 0-1.414-1.414L9.836 19.81a3.985 3.985 0 0 1-2.761 1.123 3.975 3.975 0 0 1-2.799-1.122 3.997 3.997 0 0 1-.111-5.644l3.005-3.006a3.982 3.982 0 0 1 3.395-1.126 3.987 3.987 0 0 1 2.632 1.563 1 1 0 0 0 1.602-1.198z"/>
        </svg>`));
      heading.attr('id', `heading-${headingSlug}`).append(anchor);
    });

    $('main article iframe[allowfullscreen]').each((index, element) => {
      const embed = $(element);
      embed.replaceWith($('<div></div>').addClass('video-player').append(embed.clone()));
    });

    return '<!DOCTYPE html>\r\n' + $.html($('html'));
  }
  return value;
};
