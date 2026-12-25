// Gnomework mail: what waits to be read, with the Head Gnome. It shows the person's own Gmail, changes nothing in it, and holds nothing of anyone's.
// PAGE: the address a tap outside the mails opens, the person's own Gnomework page. Empty: no such tap.
const PAGE = "";
const FULL = { maxWidth: "infinity", maxHeight: "infinity" };
const system = ({ ground = { light: "#FFFFFF", dark: "#1F1F1F" }, well = { light: "#F4F4F4", dark: "#2C2C2C" }, ink = { light: "#1A1A1A", dark: "#EFEFEF" }, gray = { light: "#1A1A1AB3", dark: "#EFEFEFB3" }, accent = ink, muted = { light: "#1A1A1A9E", dark: "#EFEFEF8C" } } = {}) => {
  const t = (s, font, weight, o = {}) => Text(String(s), { font, weight, color: ink, lineLimit: 1, ...o }), pill = (label, color, { icon, font = 15, ...o }) => HStack({ spacing: 6, clip: "capsule", ...o }, icon ? Icon(icon, { font: 17, weight: "semibold", color }) : null, t(label, font, "semibold", { color, padding: { trailing: icon ? 4 : 0 } }));
  return { ground, well, ink, gray, accent, muted, t, second: (s, font = 15, o = {}) => t(s, font, "regular", { color: gray, ...o }),
    main: (label, action, args, o) => Button({ action, args, hidden: o?.hidden }, pill(label, ground, { height: 40, padding: { horizontal: 16 }, background: ink, ...o, hidden: undefined })),
    quiet: (label, action, args, o) => Button({ action, args, hidden: o?.hidden }, pill(label, ink, { height: 32, padding: { horizontal: 12 }, border: { color: { color: ink, opacity: 0.2 }, width: 1 }, ...o, hidden: undefined })),
    round: (icon, label, action, args, o) => Button({ action, args, hidden: o?.hidden }, Icon(icon, { label, font: 17, color: gray, width: 32, height: 32, ...o, hidden: undefined })),
    tile: (name, o = {}) => Icon(name, { font: 20, color: accent, width: 36, height: 36, background: well, cornerRadius: 12, ...o }),
    hero: (label, value, font = 34, o = {}) => VStack({ align: "leading", spacing: 2 }, t(label, 15, "regular", { color: gray }), t(value, font, "bold", { contentTransition: "numericText", accentable: true, ...o })),
    pair: (title, line, font = 15, o = {}) => VStack({ align: "leading", spacing: font > 13 ? 6 : 4, maxWidth: "infinity", frameAlign: "leading" }, t(title, font, "semibold", o), line ? t(line, font, "regular", { color: gray, ...o }) : null),
    chip: (value, font = 15, o = {}) => t(value, font, "bold", { color: ground, background: accent, cornerRadius: 10, height: 36, padding: { horizontal: 8 }, ...o }),
    box: (o, ...kids) => VStack({ align: "leading", spacing: 6, padding: 12, background: well, cornerRadius: 16, ...o }, kids),
    root: { containerBackground: { linear: [ground, ground] }, tint: accent, color: ink, lineGap: 3, padding: 4, ...FULL } }; };
const FACE = `755F50 293 363 196 355 140 460 216 527 207 522 199 517 190 512 163 555 195 613 245 615 222 675 283 714 337 706 347 735 364 744 394 748 416 762 449 775 474 760 482 755 487 745 496 745 510 744 520 753 532 756 554 762 581 753 603 746 619 629 613 509 612 390 500 362 407 346 293 363
B18D79 284 376 181 333 156 492 223 514 205 454 226 403 284 376,294 401 224 388 222 498 284 514 267 473 275 440 294 401,183 532 212 587 260 558 305 539 275 632 196 636 183 532,294 578 217 600 243 660 294 695 281 654 283 619 294 578,326 603 279 625 300 674 337 695 335 681 331 661 337 647 343 635 362 640 351 622 345 613 335 608 326 603,348 706 390 706 425 724 454 755 409 760 363 753 348 706,411 699 472 746 489 697 525 752 470 774 430 754 411 699
DCC5B8 252 379 201 392 195 438 209 482 214 442 228 412 252 379,199 543 228 572 252 562 287 548 260 593 212 603 199 543,280 592 249 619 254 658 287 681 277 650 275 624 280 592
E38A50 598 700 602 742 599 779 585 819 609 893 688 932 762 929 842 896 848 842 791 780 788 757 785 733 782 709 720 706 659 703 598 700
C2642E 598 709 668 760 709 765 782 716 796 776 733 797 683 789 658 784 634 773 612 762 607 745 602 727 598 709
EDA21C 351 1000 397 901 458 867 489 1000 443 1000 397 1000 351 1000,950 894 967 902 983 910 1000 918 1000 931 1000 944 1000 957 989 957 979 957 968 957 962 936 956 915 950 894
57591F 402 926 434 871 507 862 564 848 630 878 696 909 762 940 762 960 762 980 762 1000 670 1000 578 1000 486 1000 476 956 459 886 402 926,881 858 936 869 957 898 972 950 943 956 915 961 887 966 885 930 883 894 881 858
EDA21C 638 1000 670 953 710 929 762 908 813 924 839 948 851 1000 780 1000 709 1000 638 1000
8C451E 807 968 867 942 936 938 1000 929 1000 953 1000 976 1000 1000 936 1000 871 1000 807 1000 807 989 807 979 807 968
F6E0BC 603 787 485 842 551 973 664 979 714 982 741 963 762 918 711 899 618 879 603 819 603 809 603 798 603 787,782 785 904 807 946 966 835 960 803 958 782 942 762 918 821 877 833 842 782 785
777124 585 862 621 889 679 922 713 938 683 916 626 881 585 862,592 853 581 870 591 886 606 892 615 878 612 859 592 853,573 885 580 902 599 907 613 901 607 887 590 877 573 885,645 885 635 903 646 920 661 926 669 911 665 891 645 885,635 947 653 956 672 946 681 933 666 926 645 929 635 947,805 929 824 905 845 864 855 840 839 861 816 900 805 929,848 840 837 856 845 872 858 879 866 867 864 848 848 840,879 901 867 887 850 891 840 902 851 913 868 915 879 901,819 890 808 903 814 916 826 922 835 912 835 897 819 890,862 927 852 914 834 913 823 920 831 931 848 937 862 927
F0965A 324 605 441 538 503 602 567 695 518 784 364 644 324 605,895 518 913 486 938 476 973 472 995 503 923 627 887 638 889 598 892 558 895 518,621 310 665 255 758 249 806 301 849 348 859 402 875 461 879 478 888 493 892 511 908 580 902 681 830 719 790 740 744 746 699 745 596 741 558 693 544 596 540 569 534 541 539 514 545 477 561 444 574 409 587 375 597 339 621 310
C2642E 342 612 361 609 381 606 400 608 411 609 492 632 496 640 504 659 494 681 486 699 422 684 456 668 436 645 416 622 371 617 342 612,968 486 940 499 922 514 910 543 920 551 930 559 940 567 949 540 959 513 968 486,663 312 619 369 564 414 553 488 576 420 592 439 628 397 647 374 655 340 663 312
755F50 716 284 694 290 669 297 652 316 639 330 645 353 636 369 612 411 549 444 546 492 543 545 575 611 570 638 561 678 522 691 513 725 511 734 511 746 515 755 525 772 576 804 540 828 528 836 512 830 500 826 571 802 476 770 476 722 475 664 587 647 493 578 445 581 397 582 349 582 322 514 328 490 363 425 445 274 559 263 716 284,702 284 790 250 869 282 883 379 954 390 969 436 922 489 923 460 915 442 887 433 862 543 959 549 968 624 974 675 934 672 910 699 890 721 909 746 933 748 911 762 879 770 876 734 870 687 932 674 933 640 934 614 890 563 879 537 830 420 847 322 702 284
B18D79 681 287 565 290 490 336 418 426 463 471 533 486 584 437 605 417 662 318 681 287,394 454 444 509 506 499 560 454 560 471 561 491 551 506 526 540 386 530 375 490 372 477 386 463 394 454,365 518 423 560 494 574 539 507 544 521 553 541 546 556 523 599 370 594 357 546 355 537 361 526 365 518,532 525 555 562 589 620 558 663 541 688 509 691 507 726 504 774 561 774 535 823 532 758 477 765 477 725 478 690 519 675 533 646 550 613 537 559 532 525,759 291 880 300 823 342 869 379 884 391 905 389 922 399 958 420 951 461 922 482 937 397 870 452 837 418 819 401 822 373 811 352 799 328 778 309 759 291,894 532 902 549 911 568 926 582 941 596 969 593 970 621 970 683 875 677 901 734 887 730 872 727 877 709 882 696 892 686 901 676 910 664 926 651 931 637 940 612 905 554 894 532
DCC5B8 681 291 577 292 528 338 465 415 562 480 638 366 681 291,411 468 464 505 493 491 546 465 544 550 447 506 411 468,550 560 586 632 550 664 500 716 490 643 567 692 550 560,780 301 803 309 835 318 845 342 849 351 850 362 856 370 870 387 892 398 911 408 857 417 854 406 828 365 814 342 796 322 780 301,922 582 1000 612 951 657 904 688 940 655 942 625 922 582
777124 50 498 40 524 76 518 84 499 95 476 81 441 75 417 70 395 62 374 60 351 56 270 106 186 157 127 251 20 357 0 489 43 549 67 602 102 647 149 703 147 732 167 757 216 842 244 895 286 887 381 850 295 801 275 709 278 667 280 627 284 588 300 489 340 339 473 349 590 307 572 308 538 314 496 291 460 284 430 293 388 280 373 275 360 280 340 253 326 234 323 209 343 150 390 172 449 142 507 132 526 111 544 90 551 53 564 0 521 21 480 37 463 70 487 50 498
4E4815 280 340 205 300 163 389 156 452 91 411 155 255 207 259 224 260 267 324 280 340,394 83 306 170 272 219 284 348 212 285 252 184 315 129 338 108 366 96 394 83,647 149 616 145 585 141 554 147 431 170 351 288 293 388 244 261 398 162 506 143 553 135 600 142 647 149,757 216 726 206 695 196 662 197 544 198 424 294 362 387 340 421 327 459 314 496 244 413 315 359 383 304 504 207 608 158 757 216,881 348 838 233 757 249 652 270 538 293 397 379 358 495 348 525 349 558 349 590 320 508 378 436 438 384 528 306 708 232 824 295 847 307 864 328 881 348
332B0A 277 337 206 310 176 363 163 426 159 407 155 388 159 369 162 354 199 278 216 280 219 281 264 328 277 337,379 110 318 175 287 224 287 316 225 229 310 154 379 110,585 152 443 169 374 241 305 362 317 206 449 160 585 152,621 209 469 244 389 316 326 457 323 438 319 417 325 398 343 335 444 256 503 234 540 219 581 214 621 209
8A8630 259 74 162 135 124 200 103 312 82 194 147 107 259 74,532 82 470 50 409 42 348 78 401 0 471 23 532 82,723 177 653 152 589 170 525 206 576 163 673 107 723 177,801 259 699 200 628 226 532 284 551 263 570 242 594 228 661 190 752 201 801 259
EF834E 580 597 575 559 670 545 675 584 680 622 586 635 580 597,826 521 831 492 880 501 875 530 870 559 821 550 826 521
FBEADB 590 545 594 520 608 502 631 494 642 490 653 490 663 496 673 503 678 514 684 523 655 543 624 549 590 545,773 496 772 488 771 480 773 472 777 454 802 421 823 439 829 443 831 451 833 457 839 479 824 480 808 485 797 489 785 493 773 496
4A2212 633 516 633 484 677 484 677 516 677 547 633 547 633 516,795 464 791 434 828 428 832 458 836 488 799 494 795 464
1C0F0A 646 516 646 499 669 499 669 516 669 533 646 533 646 516,806 463 803 446 824 443 826 459 829 476 809 479 806 463,576 543 597 531 586 519 598 505 614 487 650 476 670 494 679 502 682 513 685 523 679 515 674 507 666 501 646 487 617 497 603 515 597 524 594 534 591 545 586 544 581 543 576 543,571 526 583 530 590 525 598 514 596 520 594 526 593 532 586 530 578 528 571 526,585 507 594 516 603 507 611 500 606 506 602 512 598 518 593 515 589 511 585 507,772 496 768 487 764 478 765 468 767 431 812 408 838 445 827 438 819 437 806 439 775 444 775 470 776 496 775 496 773 496 772 496,819 429 823 439 829 437 834 428 834 435 834 441 834 448 829 441 824 435 819 429
FFFFFF 633 510 633 503 645 503 645 510 645 516 633 516 633 510,795 455 795 450 806 450 806 455 806 460 795 460 795 455
5E2F18 555 497 553 488 552 479 553 470 557 446 578 423 599 413 611 408 646 401 657 412 661 416 661 424 662 430 614 425 563 445 555 497,742 400 721 374 728 358 760 350 770 347 782 344 792 347 812 352 820 373 826 390 810 371 782 352 760 375 753 383 750 393 742 400
C2642E 723 565 723 536 796 490 811 530 828 574 723 609 723 565,594 501 619 466 657 461 682 499 657 469 621 475 594 501,763 470 764 458 764 446 769 436 775 423 794 407 810 412 816 414 820 419 823 423 788 411 771 439 763 470,604 582 604 579 609 579 609 582 609 584 604 584 604 582,622 574 622 572 626 572 626 574 626 577 622 577 622 574,638 585 638 582 642 582 642 585 642 588 638 588 638 585,622 596 622 593 626 593 626 596 626 599 622 599 622 596,743 500 743 497 747 497 747 500 747 503 743 503 743 500,755 509 755 506 759 506 759 509 759 512 755 512 755 509,837 514 837 511 841 511 841 514 841 517 837 517 837 514,851 523 851 520 855 520 855 523 855 526 851 526 851 523,840 532 840 529 844 529 844 532 844 535 840 535 840 532
EE8A54 727 562 728 539 792 492 807 531 822 569 725 600 727 562
F6AE7E 768 536 766 530 786 522 788 529 791 536 771 543 768 536
6E2813 749 572 748 566 772 562 773 567 774 573 750 577 749 572,793 565 793 555 797 552 806 550 806 559 801 563 793 565
CB5A38 691 623 711 630 729 634 746 622 753 617 758 612 766 609 773 607 779 611 786 610 803 607 819 594 833 584 832 608 825 624 803 636 764 659 727 645 691 623
5A1C10 679 620 693 616 703 628 716 628 768 628 806 617 838 577 835 585 832 595 826 602 804 627 748 637 716 632 703 631 691 626 679 620`;
const DAY = 86400000;
const dayAt = (year, month, day) => Date.UTC(year, month - 1, day) / DAY;
const FORMATS = new Map(), formatOf = (locale, options) => { const key = locale + JSON.stringify(options); if (!FORMATS.has(key)) FORMATS.set(key, new Intl.DateTimeFormat(locale, options)); return FORMATS.get(key); };
const dayOf = (when, zone) => {
  if (typeof when === "string" && /^\d{4}-\d{2}-\d{2}([T ][\d:.]+)?$/.test(when)) return dayAt(+when.slice(0, 4), +when.slice(5, 7), +when.slice(8, 10));
  if (typeof when === "number" && Math.abs(when) < 1e7) return when;
  const date = new Date(typeof when === "number" && when >= 1e9 && when < 4e9 ? when * 1000 : when ?? NaN), p = {};
  if (isNaN(date)) return NaN;
  for (const { type, value } of formatOf("en-US", { timeZone: zone, year: "numeric", month: "numeric", day: "numeric" }).formatToParts(date)) p[type] = +value;
  return dayAt(p.year, p.month, p.day);
};
const sayDay = (day, locale, options = { weekday: "short", month: "short", day: "numeric" }) => formatOf(locale, { ...options, timeZone: "UTC" }).format(new Date(day * DAY));

// The Head Gnome, drawn over the approved picture in few shapes and few curves, so that she is light. A row of FACE is a color and its shapes: a start point, then six numbers per curve, in thousandths of the width.
// Each shape gets a frame of its own size. The Home Screen has little memory, and dozens of layers as large as the whole picture are too many for it.
// A shape that ends near the edge of the picture gets a frame up to that edge, a hair less, so that rounding never carries it over.
const pt = z => Math.round(z * 100) / 100;
const GNOME = FACE.split("\n").map(row => { const at = row.indexOf(" "), shapes = row.slice(at + 1).split(",").map(s => s.split(" ").map(Number)), all = shapes.flat(), d = [];
  const X = all.filter((_, i) => i % 2 === 0), Y = all.filter((_, i) => i % 2), x = Math.min(...X), y = Math.min(...Y), edge = z => z > 920 ? 1000 : z, w = edge(Math.max(...X)) - x, h = edge(Math.max(...Y)) - y;
  const fit = v => v.map((z, i) => { const span = i % 2 ? h : w, k = span > 260 ? 1000 : 100; return Math.round((z - (i % 2 ? y : x)) / span * k) / k; });
  for (const v of shapes) { d.push(["M", ...fit(v.slice(0, 2))]); for (let i = 2; i < v.length; i += 6) d.push(["C", ...fit(v.slice(i, i + 6))]); d.push(["Z"]); }
  return { d, fill: "#" + row.slice(0, at), x, y, w, h }; });
const gnome = size => ZStack({ align: "topLeading", frameAlign: "topLeading", width: size, height: size, label: "The Head Gnome" }, GNOME.map(p => Path({ d: p.d, fill: p.fill, width: pt(p.w * size / 1000) - (p.x + p.w === 1000 ? 0.25 : 0), height: pt(p.h * size / 1000) - (p.y + p.h === 1000 ? 0.25 : 0), offset: { x: pt(p.x * size / 1000), y: pt(p.y * size / 1000) } })));

// PAGE is where a tap goes that is not on a day, an event, a mail or a button. Where nothing takes a tap, the iPhone opens the page of the widget itself.
const home = (node, to = PAGE) => (to ? Link(to, node) : node);
const door = (align, padding, width, height, to = PAGE) => (to ? VStack({ ...FULL, frameAlign: align, padding }, Link(to, Rectangle({ width, height, fill: "clear", label: "Open Gnomework" }))) : null);
// All of a picture with no rows to tap takes the tap, but the corner at the top right, where the page arrows or the refresh button are.
const doors = (W, H, to = PAGE, top = W > 162 ? 64 : 60) => [door("topLeading", { top: 8, leading: 8 }, W - 86, top - 24, to), door("bottomLeading", { bottom: 8, leading: 8 }, W - 16, H - top, to)];
const mat = (w, h, top, node, to = PAGE) => VStack({ padding: { top: 8, leading: 16 } }, home(VStack({ width: w - 32, height: h - 16, frameAlign: "topLeading", padding: { top: top - 8, leading: 4 } }, node), to));

const { well, ink, t, second, round, root: base } = system({ ground: { light: "#EAF0EB", dark: "#1E2A21" }, well: { light: "#CFDDD1", dark: "#2E4033" }, ink: { light: "#2F4231", dark: "#EEF3EE" }, gray: { light: "#2F4231CC", dark: "#EEF3EEB3" } });
const EVERY = 15, LATE = (EVERY - 1) * 60000, LEFT = { maxWidth: "infinity", frameAlign: "leading" }, P = { privacy: true }, MOST = 12;
// Unread mail of the last week, without ads and social mail.
const WAITING = "in:inbox is:unread newer_than:7d -category:promotions -category:social -category:forums";
const str = v => (typeof v === "string" ? v.replace(/[\u034F\u200B-\u200F\u2060\uFEFF]/g, "").replace(/\s+/g, " ").trim() : "");
const safe = u => (typeof u === "string" && u.startsWith("https://mail.google.com/") && !/[\\\s]/.test(u) ? u : "");
// With no mail Gmail answers {}. Another shape is a failure, never "nothing there".
const rowsOf = d => { const all = JSON.stringify(d) === "{}" || (d && d.threads === undefined && d.resultCountEstimate !== undefined) ? [] : d && d.threads;
  if (!Array.isArray(all)) throw new Error("search_threads gave another shape");
  return all.filter(x => x && x.id).map(x => { const m = x.messages?.[x.messages.length - 1] ?? {}, name = (m.addressDisplayNames || []).find(a => a && a.emailAddress === m.sender);
    return { from: str(name?.displayName) || str(m.sender).replace(/@.*$/, "") || "Someone", about: str(m.subject) || "No subject", when: Date.parse(m.date) || 0, u: safe(x.viewUrl) }; }).sort((a, b) => b.when - a.when); };
const failed = ctx => !!ctx.loadError && ctx.now - ctx.state.at > LATE;
const whenOf = (ctx, m) => { if (!m.when) return ""; const off = dayOf(ctx.now, ctx.timeZone) - dayOf(m.when, ctx.timeZone);
  return off < 1 ? formatOf(ctx.locale, { hour: "numeric", minute: "2-digit", hour12: ctx.units.hours === 12, timeZone: ctx.timeZone }).format(new Date(m.when)) : off === 1 ? "Yesterday" : sayDay(dayOf(m.when, ctx.timeZone), ctx.locale, { weekday: "short" }); };

// Mail that comes in cannot wake the widget, so "All read" says when it looked.
const checked = ctx => "Checked " + whenOf(ctx, { when: ctx.state.at });

widget = {
  layout: 2,
  initialState: { mails: [], more: false, at: 0 }, refreshMinutes: EVERY,
  leftOut: { small: ["refresh"] },
  async load(ctx) {
    const all = rowsOf((await connector.call("search_threads", { query: WAITING, pageSize: MOST + 1, view: "THREAD_VIEW_SUMMARY" })).data);
    ctx.state.mails = all.slice(0, MOST); ctx.state.more = all.length > MOST; ctx.state.at = ctx.now;
  },
  timeline(ctx) { return [new Date(ctx.now).setHours(24, 0, 1), ctx.loadError && ctx.state.at ? ctx.state.at + LATE + 1000 : 0].filter(x => x > ctx.now).sort((x, y) => x - y).map(at => ({ at, state: {} })); },
  actions: { async refresh(ctx) { await widget.load(ctx); } },
  render(ctx) {
    const W = ctx.width, H = ctx.height, f = ctx.family, s = ctx.state, rows = s.mails, small = f === "small", medium = f === "medium", wide = f === "extraWide", xl = f === "extraLarge";
    const root = { ...base, fullBleed: true, padding: 0, align: "topLeading", design: "rounded" };
    const at = (align, o, ...kids) => VStack({ ...FULL, frameAlign: align, ...o }, kids);
    const count = rows.length + (s.more ? "+" : "");
    if (!rows.length) { const [big, note] = failed(ctx) ? ["No mail now", "Not loaded"] : !s.at ? ["Hello", "One moment"] : ["All read", checked(ctx)], size = small ? 70 : medium ? 122 : f === "large" ? 220 : wide ? 300 : 340;
      return ZStack(root, at("bottomTrailing", {}, gnome(size)), at("topLeading", { align: "leading", spacing: 6, padding: 20 }, second("Mail"), t(big, small ? 20 : medium ? 28 : 34, "bold", { accentable: true, width: small ? 122 : medium ? 182 : 250, frameAlign: "leading", minScale: 0.75 }), second(note, 15, { minScale: 0.7, width: small ? 122 : 200, frameAlign: "leading" }), small || !s.at || failed(ctx) ? null : second("Last 7 days")),
        small ? null : at("topTrailing", { padding: { top: 16, trailing: 20 } }, round("arrow-clockwise", "Refresh", "refresh", {}, { frameAlign: "trailing" })), doors(W, H)); }
    const tap = (m, node) => (m.u ? Link(m.u, node) : node);
    if (small) return ZStack(root, at("bottomTrailing", {}, gnome(60)), List({ id: "mail", spacing: 0, padding: { top: 12, horizontal: 20, bottom: 16 } }, Header({ height: 32 }, t(count + (count === "1" ? " email" : " emails"), 15, "semibold", { ...LEFT, minScale: 0.85, contentTransition: "numericText" })),
      rows.map(m => VStack({ align: "leading", spacing: 4, height: H - 60, maxWidth: "infinity", frameAlign: "topLeading" }, t(m.from, 15, "bold", { ...P, accentable: true, ...LEFT }), second(m.about, 13, { ...P, lineLimit: 2, textAlign: "leading", ...LEFT }), second(whenOf(ctx, m), 13, { ...P, width: 68, frameAlign: "leading", minScale: 0.8 })))), doors(W, H));
    // Who it is from and when, and under it what it is about.
    const row = (h, size, timed) => m => tap(m, VStack({ align: "leading", spacing: size > 13 ? 6 : 4, height: h, ...LEFT },
      HStack({ spacing: 8, maxWidth: "infinity" }, t(m.from, size, "semibold", { ...P, ...LEFT }), timed ? second(whenOf(ctx, m), size, { ...P, width: 76, frameAlign: "trailing", minScale: 0.8 }) : null), second(m.about, size, { ...P, lineLimit: h > 70 ? 2 : 1, textAlign: "leading", ...LEFT })));
    if (medium) return ZStack(root, at("bottomLeading", { padding: { leading: 8 } }, gnome(122)),
      List({ id: "mail", spacing: 0, padding: { top: 16, bottom: 18, trailing: 20, leading: 142 } }, Header({ height: 32 }, home(t(count + (count === "1" ? " email" : " emails"), 15, "bold", { ...LEFT, height: 32, minScale: 0.85, accentable: true, contentTransition: "numericText" }))), rows.map(row(48, 13, false))), door("topLeading", { top: 16, leading: 16 }, 112, H - 32));
    const few = rows.length < (xl ? 4 : wide ? 4 : 3), pitch = few ? 78 : 0, band = wide ? H : few ? H - 49 - rows.length * pitch : xl ? 160 : 117, colW = wide ? 339 : W;
    const words = VStack({ align: "leading", spacing: 2 }, second("Mail"), t(count + " new", 28, "bold", { contentTransition: "numericText", accentable: true }));
    const hill = (w, h, size, pad) => ZStack({ align: "topLeading", width: w, height: h, background: well }, VStack({ width: w, height: h, frameAlign: "bottomTrailing" }, gnome(size)), mat(w, h, pad.top, words));
    const list = (h, size) => ZStack({ align: "topTrailing", ...FULL }, List({ id: "mail", spacing: 0 }, Header({ height: 32, padding: { trailing: 32 } }, home(t("To read", 17, "semibold", { ...LEFT, height: 32 }))), rows.map(row(h, size, true))), round("arrow-clockwise", "Refresh", "refresh", {}, { frameAlign: "trailing" }));
    if (wide) return HStack({ ...root, spacing: 0, align: "top" }, hill(colW, H, 214, { top: 20 }), VStack({ ...FULL, padding: { top: 16, bottom: 14, leading: 32, trailing: 20 } }, list(Math.floor((H - 62) / (few ? 4 : 5)), 15)));
    const n = xl ? 6 : 4, body = H - band - 17;
    return VStack({ ...root, spacing: 0, align: "leading" }, hill(W, band, few ? Math.min(260, band - 40) : xl ? 138 : 106, { top: 16, leading: 20 }), VStack({ ...FULL, padding: { top: 4, bottom: 13, horizontal: 20 } }, list(pitch || Math.floor((body - 32) / n), xl || few ? 15 : 13)));
  },
  extraWide: ctx => widget.render(ctx),
  lockScreen: {
    circular: ctx => VStack({ spacing: 0 }, ctx.state.at ? Text(ctx.state.mails.length + (ctx.state.more ? "+" : ""), { font: 20, weight: "bold", ...P }) : Icon("envelope", { font: 20 }), Text("mail", { font: 13, lineLimit: 1, minScale: 0.8 })),
    rectangular: ctx => { const n = ctx.state.mails.length; return VStack({ align: "leading", spacing: 0, maxWidth: "infinity", frameAlign: "leading" }, Text("Gnomework", { font: 15, weight: "semibold" }), Text(!ctx.state.at ? "One moment" : n ? n + (ctx.state.more ? "+" : "") + " new mail" : "All read", { font: 15, lineLimit: 1, ...P }), Text(ctx.state.at ? checked(ctx) : "Mail", { font: 15, lineLimit: 1, minScale: 0.8, color: "secondary" })); },
    inline: ctx => Text(ctx.state.mails.length ? ctx.state.mails.length + (ctx.state.more ? "+" : "") + " new mail" : "No new mail", { lineLimit: 1, ...P }),
  },
};
