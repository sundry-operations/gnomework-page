// Gnomework: the household's day at a glance, with the Head Gnome. It shows the person's own Google Calendar, and holds nothing of anyone's.
// PAGE: the address of this person's own Gnomework page. "Open Gnomework" goes there. Empty: no button.
const PAGE = "";
// HOLIDAYS: the ones this household celebrates, by the keys in DATES below.
const HOLIDAYS = ["newyear", "valentine", "stpatrick", "easter", "juneteenth", "july4", "halloween", "thanksgiving", "christmas"];
// LEAVE_OUT: names of calendars that stay off this widget, such as a work calendar. Empty: all of them show.
const LEAVE_OUT = [];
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
const FACE = `777124 924 747 874 711 967 675 964 625 963 606 947 592 946 575 946 541 975 510 972 477 971 464 944 482 941 465 938 447 946 430 936 414 925 397 901 394 892 376 879 352 884 325 865 300 812 228 721 186 648 144 474 43 331 0 168 124 0 346 112 360 84 491 70 551 13 423 17 509 17 519 21 530 29 537 157 642 154 273 269 341 293 356 193 396 185 434 184 435 184 437 184 438 180 476 216 496 216 526 216 539 195 523 192 522 182 521 189 570 191 576 199 606 224 601 238 621 247 634 240 653 251 667 263 682 399 754 421 759 442 765 466 751 486 760 541 785 505 831 513 832 593 836 485 734 575 746 585 747 598 751 604 761 640 824 354 912 385 962 417 1000 923 1000 988 970 1000 918 769 822 779 760 784 730 837 708 856 687 864 678 901 621 917 629 940 640 886 700 882 714 878 732 909 769 924 747,598 111 597 97 566 83 556 76 453 14 345 0 238 55 146 107 38 269 62 378 69 411 107 404 97 453 96 456 96 459 95 461 93 467 91 473 89 478 61 545 64 480 41 474 22 469 9 496 19 510 113 641 118 347 130 323 150 283 324 115 359 99 403 78 298 231 290 268 289 270 283 299 288 299 296 299 311 276 315 271 455 105 422 153 598 111,305 385 322 385 468 238 525 218 572 201 625 188 675 185 680 185 739 190 734 182 663 51 276 269 305 385
755F50 925 748 889 697 958 693 964 635 968 593 927 562 918 524 909 488 949 501 952 479 957 440 917 411 894 379 831 290 879 266 728 270 667 272 611 287 557 316 454 371 404 437 329 517 327 519 325 520 323 520 322 520 321 520 320 520 266 477 343 345 251 370 224 378 204 396 193 421 170 469 207 484 216 525 219 539 191 521 189 523 181 533 186 557 189 568 198 600 219 600 237 619 255 639 251 669 278 690 330 731 485 749 519 786 535 803 507 833 530 825 532 824 533 824 534 823 548 813 548 794 540 781 505 722 606 765 606 739 605 708 570 709 563 686 558 667 578 641 577 620 571 559 523 515 572 454 590 432 616 422 629 395 649 356 677 306 730 314 799 324 896 564 922 634 934 667 885 689 882 719 880 736 909 767 925 748
C2642E 917 619 942 568 886 591 945 579 928 553 981 504 972 475 970 470 958 473 955 473 937 478 932 465 910 483 902 489 898 514 889 506 824 451 853 344 764 308 667 268 544 429 536 509 532 555 566 596 561 638 557 667 503 694 511 723 517 743 561 714 576 723 629 756 569 817 603 822 631 826 660 826 688 826 723 826 775 834 808 817 826 808 782 784 780 775 769 732 839 715 861 688 868 680 899 606 917 619,316 604 310 630 501 805 530 643 544 565 326 562 316 604
F0965A 907 607 877 484 791 183 647 372 621 406 577 428 561 469 539 525 560 561 571 615 578 646 563 677 579 706 625 790 822 740 882 658 890 646 911 623 907 607
755F50 760 296 819 251 845 386 885 374 892 372 891 362 891 357 890 243 678 274 616 298 534 329 436 387 380 457 371 468 326 557 315 553 269 536 314 406 288 374 278 361 231 363 237 386 239 393 257 376 264 379 275 384 267 408 266 417 265 428 278 483 265 488 248 494 237 438 225 445 205 455 240 489 240 497 240 506 208 498 202 502 195 507 220 521 211 531 223 544 254 525 269 545 296 582 175 575 207 605 251 646 280 544 302 567 321 588 224 668 290 701 336 724 343 657 352 659 358 661 361 679 364 684 399 754 334 725 372 742 408 759 435 755 472 761 481 762 530 797 533 794 560 762 513 820 477 729 471 714 335 616 325 617 303 617 322 672 312 675 301 677 290 641 290 633 287 565 425 578 467 593 476 597 519 637 523 634 538 623 501 573 512 558 525 564 553 507 540 490 515 501 424 638 377 552 369 537 430 548 435 541 446 524 385 536 380 516 373 487 535 500 552 461 554 455 455 465 450 436 447 415 512 434 523 422 515 413 483 424 482 408 480 397 639 297 666 293 686 290 659 317 670 318 721 323 750 302 797 342 842 381 880 524 895 583 901 606 922 623 920 648 920 649 914 675 921 670 952 652 876 485 872 442 871 437 873 434 878 436 903 446 924 523 937 473 948 434 772 323 760 296
777124 874 315 869 294 837 269 822 255 653 98 286 400 329 482 358 478 358 449 376 436 457 379 550 320 644 288 738 255 871 315 874 315
F5D1A3 747 930 747 929 587 757 548 846 502 948 735 1000 747 930
57531A 755 209 761 190 703 181 695 181 611 177 247 325 292 439 297 450 310 440 315 436 375 387 415 320 482 278 538 244 605 221 670 214 680 213 752 221 755 209,15 505 13 507 14 510 14 512 17 559 90 560 115 531 178 456 93 361 167 293 176 284 186 276 199 273 202 272 205 272 208 272 300 281 244 247 324 155 330 149 398 97 389 87 355 51 233 219 214 238 187 267 149 280 129 316 98 373 142 469 88 513 59 536 27 497 15 505,451 918 451 932 475 987 488 993 494 996 501 997 508 997 535 1000 564 981 585 984 600 987 649 1000 663 994 666 989 594 955 589 950 549 919 561 845 506 864 412 894 522 970 498 982 490 985 467 919 451 918,251 84 230 76 70 295 99 319 104 324 114 298 116 295 156 230 214 181 246 110 247 107 258 87 251 84
3B330A 361 120 302 111 274 253 250 282 242 292 228 274 222 269 193 247 151 297 140 322 106 408 167 466 101 544 190 526 131 392 165 347 168 344 185 329 188 339 190 347 163 382 175 386 187 390 215 354 225 348 244 334 257 348 273 342 280 340 282 329 284 323 298 274 361 154 361 120,560 234 483 230 244 482 293 524 318 546 297 495 385 384 434 322 496 289 556 240 559 238 560 237 560 234
F0965A 769 920 761 890 814 863 787 829 764 799 713 788 679 778 665 774 635 761 620 769 544 810 746 918 769 920,358 618 367 592 490 645 488 618 483 569 328 571 324 607 320 636 461 736 482 701 506 661 355 625 358 618
57531A 286 346 331 374 248 311 450 189 484 169 544 137 586 145 593 146 645 156 634 138 561 17 284 234 282 320 282 326 279 342 286 346,477 374 474 375 472 376 469 378 464 381 460 384 455 387 449 391 244 516 313 557 324 564 353 504 357 498 391 451 445 421 477 374
F5D1A3 805 808 794 816 739 992 856 954 953 923 828 791 805 808
B18D79 277 687 285 681 258 637 282 633 290 631 295 693 314 681 323 675 318 650 318 641 318 567 295 544 216 530 209 528 192 512 186 515 180 517 182 531 182 536 185 628 249 564 269 598 278 613 243 622 241 635 240 645 261 699 277 687,928 745 927 741 910 738 908 727 905 690 967 671 964 630 961 579 910 529 901 472 899 459 894 427 874 430 858 432 879 478 880 486 888 595 965 598 890 698 853 748 928 749 928 745,506 667 519 667 546 631 549 617 550 614 537 581 547 584 601 601 528 677 526 693 603 685 561 571 535 540 519 522 519 562 512 551 503 535 528 517 528 503 492 519 482 555 436 557 422 558 379 527 369 538 363 546 375 560 380 564 420 594 463 546 497 561 539 580 510 638 506 667,265 444 157 451 304 397 266 378 217 356 162 438 187 483 193 494 244 521 252 507 260 493 185 459 200 418 205 404 225 485 258 491 284 496 272 443 265 444,748 290 750 292 752 292 755 293 816 313 841 351 830 340 821 331 808 310 793 309 795 326 871 431 902 419 898 415 873 399 883 390 927 354 930 526 947 457 956 419 794 259 748 290,428 503 417 496 367 490 373 514 393 594 547 476 545 469 543 463 529 468 525 469 510 473 482 473 471 480 468 482 466 484 463 487 452 499 475 504 462 516 443 534 397 541 428 503
8C451E 822 986 827 999 1000 1000 997 959 995 947 983 943 972 942 926 937 882 960 835 952 810 947 786 926 760 930 753 931 660 980 659 984 656 999 696 987 701 985 747 966 798 925 822 986
D7BCAC 567 381 572 334 493 390 489 410 505 418 533 392 547 403 544 407 437 469 520 458 559 453 682 361 653 315 634 283 577 378 567 381,545 579 535 582 542 617 538 626 516 667 404 775 540 797 550 799 496 739 499 729 510 686 576 661 566 611 565 605 555 575 545 579
C2642E 653 864 658 847 587 789 623 768 624 767 626 766 627 766 628 766 843 841 775 758 766 747 716 747 702 744 494 696 634 861 653 864
3B330A 589 143 539 95 240 321 290 382 298 391 379 272 392 259 439 207 573 164 589 143
B18D79 654 336 656 338 658 335 659 333 673 317 690 286 656 295 625 303 472 394 478 410 510 492 615 310 642 311 657 311 647 332 654 336
DC8515 364 986 375 1000 462 1000 461 974 458 881 344 947 364 986
777124 613 908 588 931 617 916 639 920 663 925 627 938 635 945 646 955 711 939 712 933 713 926 707 919 702 914 692 901 658 917 643 904 638 899 593 852 589 853 547 871 608 902 613 908
57531A 886 863 883 865 890 999 960 934 979 916 893 857 886 863
755F50 526 694 518 690 504 718 503 724 496 767 586 764 599 740 600 737 599 734 598 731 578 672 551 730 526 718 518 714 531 697 526 694
F0965A 803 811 811 804 791 780 781 788 775 794 799 815 803 811,929 959 932 959 964 958 961 952 959 947 931 955 929 959
EF834E 677 584 683 626 584 640 578 597 573 555 671 541 677 584,883 531 878 563 820 553 826 520 832 488 889 499 883 531
C75F32 594 501 623 471 653 469 682 499 649 475 626 478 594 501,764 468 766 433 787 413 822 422 788 421 773 435 764 468,724 569 718 535 795 494 810 537 823 573 731 602 724 569
FBEADB 590 545 602 497 659 473 684 523 660 544 619 547 590 545,773 496 773 477 793 414 824 442 860 474 792 491 773 496
4A2212 676 524 668 552 617 528 634 500 647 478 682 503 676 524,798 444 814 422 847 461 824 478 806 492 786 459 798 444
1C0F0A 657 503 672 503 672 528 657 528 641 528 641 503 657 503,819 474 805 476 800 451 814 448 828 446 832 471 819 474,575 541 587 530 592 516 603 504 633 471 669 490 685 523 660 494 623 483 600 523 597 528 595 541 591 545 588 547 577 542 575 541,574 528 584 529 588 526 594 518 591 533 589 535 574 528,584 514 592 517 595 512 600 507 599 511 597 516 595 520 591 518 588 516 584 514,838 445 831 457 786 405 773 496 771 496 771 494 771 492 769 475 769 457 781 443 799 421 820 428 838 445,817 431 819 430 820 429 821 428 823 431 825 436 826 439 823 437 820 434 817 431,825 438 827 435 830 433 833 430 833 435 832 440 832 445 829 443 827 440 825 438,830 454 836 454 833 475 829 476 827 470 830 460 830 454
F3E6DF 633 509 634 505 645 507 644 511 643 516 633 514 633 509,795 456 794 452 803 449 804 453 805 457 797 461 795 456
5E2F18 555 497 555 458 626 380 655 415 682 448 587 414 555 497,742 400 714 361 794 315 826 390 783 358 777 368 742 400
E8804B 727 568 718 545 790 491 807 534 822 568 737 595 727 568
F5AE7C 768 537 766 531 782 525 784 531 786 537 770 543 768 537
6E2813 746 575 750 561 762 565 772 571 761 571 755 571 746 575,793 565 794 556 798 554 806 550 805 559 800 561 793 565
BE4C2C 684 622 721 628 814 612 838 579 811 630 735 645 684 622
DB643C 704 630 751 630 787 626 826 599 833 660 736 647 704 630
5A1C10 682 620 684 618 689 619 692 620 721 628 745 630 774 620 797 613 817 599 833 581 835 578 837 576 839 579 810 614 724 658 682 620
C9552B 631 574 631 569 631 580 631 574,619 584 624 584 613 584 619 584,591 584 597 584 585 584 591 584,660 561 665 561 654 561 660 561,752 509 747 509 758 509 752 509,746 503 746 509 746 497 746 503,736 518 736 513 736 524 736 518,839 500 833 500 845 500 839 500,833 526 833 520 833 531 833 526,866 515 872 515 860 515 866 515,854 534 860 534 848 534 854 534,822 522 822 528 822 516 822 522`;
const NIGHT = `777124 924 747 874 711 965 676 964 627 962 543 975 475 936 414 925 397 901 394 892 376 879 352 884 325 865 300 812 228 721 186 648 144 480 46 323 0 168 124 0 341 115 346 84 491 70 551 13 423 17 509 17 519 21 530 29 537 160 644 150 271 269 341 301 361 250 371 238 374 146 404 205 472 216 525 219 540 193 522 191 522 162 531 241 654 251 667 298 727 449 740 489 762 539 789 504 831 513 832 593 836 485 734 575 746 585 747 598 751 604 761 640 824 354 912 385 962 417 1000 923 1000 988 970 1000 918 769 822 779 760 784 730 837 708 856 687 864 678 901 621 917 629 940 640 886 700 882 714 878 732 909 769 924 747,598 111 594 8 309 14 238 55 146 107 38 269 62 378 69 411 107 404 97 453 96 456 96 459 95 461 68 548 68 481 41 474 22 469 9 496 19 510 105 629 113 357 130 323 156 272 312 120 359 99 389 85 298 228 290 268 289 270 283 299 288 299 296 299 311 276 315 271 429 135 445 147 598 111,305 385 322 385 468 238 525 218 572 201 625 188 675 185 680 185 739 190 734 182 663 51 276 269 305 385
755F50 925 748 888 697 960 691 964 632 967 591 925 561 917 521 911 491 953 495 952 478 949 437 920 415 894 379 879 358 885 330 868 308 803 225 632 275 557 316 469 363 393 419 339 503 335 509 331 519 323 520 322 520 321 520 320 520 266 477 343 345 251 370 224 378 204 396 193 421 170 469 207 484 216 525 219 539 191 521 189 523 181 533 186 557 189 568 198 600 219 600 237 619 255 639 251 669 278 690 335 734 477 741 519 786 535 803 507 833 530 825 532 824 533 824 534 823 548 813 548 794 540 781 505 724 598 765 605 744 616 713 569 706 563 686 562 681 556 485 557 481 571 443 611 431 629 395 649 356 677 306 730 314 782 321 922 594 923 641 924 665 901 683 889 701 874 725 904 774 925 748
C2642E 917 619 942 568 886 591 945 579 928 553 981 504 972 475 970 470 958 473 955 473 931 479 908 522 889 506 824 451 853 344 764 308 664 267 544 423 536 509 532 555 566 596 561 638 557 667 503 694 511 723 517 743 561 714 576 723 740 827 315 824 688 826 723 826 775 834 808 817 826 808 782 784 780 775 769 732 839 715 861 688 868 680 899 606 917 619,316 604 310 630 501 805 530 643 544 564 329 551 316 604
F0965A 907 607 877 484 791 183 647 372 621 406 577 428 561 469 539 525 560 561 571 615 578 646 563 677 579 706 627 793 937 729 907 607
755F50 760 296 819 251 845 386 885 374 892 372 891 362 891 357 890 243 678 274 616 298 534 329 436 387 380 457 371 468 326 557 315 553 266 535 325 386 282 369 270 365 231 364 237 386 239 393 257 376 264 379 275 384 267 408 266 417 265 428 278 483 265 488 248 494 237 438 225 445 205 455 240 489 240 497 240 506 208 498 202 502 195 507 220 521 211 531 223 544 254 525 269 545 288 571 198 592 198 594 208 670 289 554 302 567 321 588 224 668 290 701 336 724 343 657 352 659 358 661 361 679 364 684 379 715 368 740 368 740 406 759 434 755 472 761 481 762 530 797 533 794 551 772 488 755 477 729 467 704 352 616 325 617 324 617 294 731 290 633 287 565 425 578 467 593 476 597 519 637 523 634 538 623 501 573 512 558 525 564 553 507 540 490 515 501 424 638 377 552 376 550 376 548 378 546 391 537 427 552 435 541 436 539 391 529 387 526 356 503 539 491 552 461 554 455 455 465 450 436 447 415 512 434 523 422 515 413 483 424 482 408 477 370 689 250 797 342 852 389 877 515 895 583 901 606 922 623 920 648 920 649 914 675 921 670 958 648 909 585 901 561 897 548 864 453 872 437 887 409 900 507 934 478 944 470 929 465 925 459 906 432 763 303 760 296
777124 874 315 869 294 837 269 822 255 653 98 286 400 329 482 344 480 584 306 650 286 732 260 868 316 874 315
F5D1A3 747 930 747 929 587 757 548 846 502 948 735 1000 747 930
57531A 755 209 761 190 703 181 695 181 611 177 247 325 292 439 297 450 310 440 315 436 375 387 415 320 482 278 538 244 605 221 670 214 680 213 752 221 755 209,15 505 6 512 23 536 29 540 89 579 130 516 148 467 158 442 132 383 136 351 153 240 233 301 253 284 280 259 295 188 324 155 330 149 398 97 389 87 355 51 233 219 214 238 187 267 149 280 129 316 98 373 142 469 88 513 59 536 27 497 15 505,451 918 451 932 475 987 488 993 494 996 501 997 508 997 535 1000 564 981 585 984 600 987 649 1000 663 994 666 989 594 955 589 950 549 919 561 845 506 864 414 894 522 970 498 982 490 985 467 919 451 918,251 84 234 78 69 294 99 319 104 324 114 298 116 295 156 230 214 181 246 110 247 107 258 87 251 84
3B330A 361 120 307 112 269 247 252 279 247 288 239 284 233 279 196 251 158 278 140 322 106 408 167 466 101 544 135 537 148 486 155 458 163 419 136 386 165 347 201 301 137 425 206 363 229 342 262 352 275 341 280 337 282 329 284 323 300 266 361 173 361 120,560 234 483 230 244 482 293 524 302 533 374 398 385 384 421 339 558 254 560 234
F0965A 769 920 761 890 814 863 787 829 764 799 713 788 679 778 665 774 635 761 620 769 544 810 746 918 769 920
57531A 286 346 331 374 248 311 450 189 484 169 544 137 586 145 593 146 645 156 634 138 550 0 218 303 286 346
F5D1A3 805 808 781 826 749 988 856 954 950 924 834 787 805 808
B18D79 277 687 285 681 258 637 282 633 290 631 295 693 314 681 388 631 241 490 186 515 182 516 182 523 182 527 175 627 249 565 269 598 278 613 243 622 241 635 240 645 261 699 277 687,928 745 915 658 968 687 964 630 964 624 962 618 960 612 944 573 915 547 906 508 903 492 904 425 874 430 858 432 879 478 880 486 887 587 956 610 890 698 853 748 928 749 928 745,506 667 554 667 544 583 547 584 601 601 528 677 526 693 603 685 561 571 535 540 519 522 519 562 512 551 503 535 528 517 528 503 492 519 482 555 436 557 422 558 379 527 369 538 363 546 375 560 380 564 420 594 463 546 497 561 539 580 510 638 506 667,265 444 175 450 294 392 266 378 217 356 162 438 187 483 193 494 244 521 252 507 260 493 185 459 200 418 205 404 225 485 258 491 284 496 272 443 265 444
8C451E 822 986 833 1000 1000 1000 997 959 995 947 983 943 972 942 939 938 669 934 659 984 656 999 696 987 701 985 747 966 798 925 822 986
D7BCAC 567 381 572 334 493 390 489 410 505 418 533 392 547 403 544 407 437 469 520 458 558 453 686 369 653 315 634 283 577 378 567 381,545 579 535 582 542 617 538 626 515 671 413 777 540 797 555 799 530 772 529 771 452 702 594 675 562 600 560 595 552 576 545 579
F0965A 358 618 367 592 490 645 488 618 483 569 328 571 324 607 320 636 461 736 482 701 510 654 354 629 358 618,929 959 932 959 964 958 961 952 959 947 931 955 929 959
C2642E 653 864 661 837 597 808 621 771 627 761 836 832 775 758 766 747 716 747 702 744 507 699 620 859 653 864
3B330A 589 143 539 95 240 321 290 382 298 391 379 272 392 259 440 207 565 175 589 143
B18D79 654 336 666 344 669 291 656 295 625 303 472 394 478 410 506 483 628 311 642 311 657 311 647 332 654 336
F0965A 803 811 811 804 791 780 781 788 775 794 799 815 803 811
EF834E 677 584 683 626 584 640 578 597 573 555 671 541 677 584,883 531 878 563 820 553 826 520 832 488 889 499 883 531
C75F32 594 501 623 471 653 469 682 499 649 475 626 478 594 501,764 468 766 433 787 413 822 422 788 421 773 435 764 468,724 569 718 535 795 494 810 537 823 573 731 604 724 569
FBEADB 590 545 602 497 659 473 684 523 660 544 619 547 590 545,773 496 773 477 793 414 824 442 860 474 792 491 773 496
4A2212 676 524 668 552 617 528 634 500 647 478 682 503 676 524,798 444 814 422 847 461 824 478 806 492 786 459 798 444
1C0F0A 657 503 672 503 672 528 657 528 641 528 641 503 657 503,819 474 805 476 800 451 814 448 828 446 832 471 819 474,575 541 608 509 646 444 685 523 616 441 611 554 575 541,574 528 584 529 588 526 594 518 591 533 589 535 574 528,584 514 592 517 595 512 600 507 599 511 597 516 595 520 591 518 588 516 584 514,830 454 836 454 833 475 829 476 827 470 830 460 830 454
F3E6DF 633 509 634 505 645 507 644 511 643 516 633 514 633 509,795 456 794 452 803 449 804 453 805 457 797 461 795 456
1C0F0A 838 445 833 453 785 414 773 496 769 496 770 472 770 469 776 429 810 420 838 445,817 431 819 430 820 429 821 428 823 431 825 436 826 439 823 437 820 434 817 431,825 438 827 435 830 433 833 430 833 435 832 440 832 445 829 443 827 440 825 438
5E2F18 555 497 555 461 625 378 655 415 677 441 582 427 555 497,742 400 712 358 796 320 826 390 787 362 774 371 742 400
E8804B 727 568 716 539 791 494 807 534 821 567 738 598 727 568
F5AE7C 768 537 766 531 782 525 784 531 786 537 770 543 768 537
6E2813 746 575 750 561 762 565 772 571 761 571 755 571 746 575,793 565 794 556 798 554 806 550 805 559 800 561 793 565
BE4C2C 684 622 725 628 811 616 838 579 811 630 735 645 684 622
DB643C 704 630 751 630 787 626 826 599 833 661 736 646 704 630
5A1C10 682 620 684 618 689 619 692 620 721 628 745 630 774 620 800 612 838 577 839 579 809 615 726 660 682 620
C9552B 631 574 631 569 631 580 631 574,619 584 624 584 613 584 619 584,591 584 597 584 585 584 591 584,660 561 665 561 654 561 660 561,752 509 747 509 758 509 752 509,746 503 746 509 746 497 746 503,736 518 736 513 736 524 736 518,839 500 833 500 845 500 839 500,833 526 833 520 833 531 833 526,866 515 872 515 860 515 866 515,854 534 860 534 848 534 854 534,822 522 822 528 822 516 822 522`;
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

// The Head Gnome, traced from the approved picture. A row of FACE is a color and its shapes: a start point, then six numbers per curve, in thousandths of the width.
// Each shape gets a frame of its own size. The Home Screen has little memory, and dozens of layers as large as the whole picture are too many for it.
// A shape that ends near the edge of the picture gets a frame up to that edge, a hair less, so that rounding never carries it over.
const pt = z => Math.round(z * 100) / 100;
const drawing = (face, fine = 400) => face.split("\n").map(row => { const at = row.indexOf(" "), shapes = row.slice(at + 1).split(",").map(s => s.split(" ").map(Number)), all = shapes.flat(), d = [];
  const X = all.filter((_, i) => i % 2 === 0), Y = all.filter((_, i) => i % 2), x = Math.min(...X), y = Math.min(...Y), edge = z => z > 920 ? 1000 : z, w = edge(Math.max(...X)) - x, h = edge(Math.max(...Y)) - y;
  const fit = v => v.map((z, i) => { const span = i % 2 ? h : w, k = span > fine ? 1000 : 100; return Math.round((z - (i % 2 ? y : x)) / span * k) / k; });
  for (const v of shapes) { d.push(["M", ...fit(v.slice(0, 2))]); 
    // A curve that one bend draws as well (within 2 thousandths) takes the shorter form, and a straight one is a line.
    for (let i = 2; i < v.length; i += 6) { const p = v.slice(i - 2, i + 6), off = Math.hypot(...[0, 1].map(j => p[j + 6] - 3 * p[j + 4] + 3 * p[j + 2] - p[j])) / 20.8, q = [0, 1].map(j => (3 * p[j + 2] + 3 * p[j + 4] - p[j] - p[j + 6]) / 4), bow = Math.hypot(...[0, 1].map(j => q[j] - (p[j] + p[j + 6]) / 2)) / 2;
      d.push(off > 2 ? ["C", ...fit(p.slice(2))] : bow < 1 ? ["L", ...fit(p.slice(6))] : ["Q", ...fit([...q, ...p.slice(6)])]); }
    d.push(["Z"]); }
  return { d, fill: "#" + row.slice(0, at), x, y, w, h }; }), GNOME = drawing(FACE), ASLEEP = drawing(NIGHT, 1000);
const gnome = (size, shapes = GNOME) => ZStack({ align: "topLeading", frameAlign: "topLeading", width: size, height: size, label: "The Head Gnome" }, shapes.map(p => Path({ d: p.d, fill: p.fill, width: pt(p.w * size / 1000) - (p.x + p.w === 1000 ? 0.25 : 0), height: pt(p.h * size / 1000) - (p.y + p.h === 1000 ? 0.25 : 0), offset: { x: pt(p.x * size / 1000), y: pt(p.y * size / 1000) } })));

// PAGE is where a tap goes that is not on a day, an event, a mail or a button. Where nothing takes a tap, the iPhone opens the page of the widget itself.
const home = (node, to = PAGE) => (to ? Link(to, node) : node);
const door = (align, padding, width, height, to = PAGE) => (to ? VStack({ ...FULL, frameAlign: align, padding }, Link(to, Rectangle({ width, height, fill: "clear", label: "Open Gnomework" }))) : null);
// All of a picture with no rows to tap takes the tap, but the corner at the top right, where the page arrows or the refresh button are.
const doors = (W, H, to = PAGE, top = W > 162 ? 64 : 60) => [door("topLeading", { top: 8, leading: 8 }, W - 86, top - 24, to), door("bottomLeading", { bottom: 8, leading: 8 }, W - 16, H - top, to)];
const mat = (w, h, top, node, to = PAGE) => VStack({ padding: { top: 8, leading: 16 } }, home(VStack({ width: w - 32, height: h - 16, frameAlign: "topLeading", padding: { top: top - 8, leading: 4 } }, node), to));

// How many days of events show. It is no setting on purpose: a wrong value on the iPhone would hide events without a word.
const DAYS = 7;
const { well, ink, ground, t, second, round, root: base } = system({ ground: { light: "#EAF0EB", dark: "#1E2A21" }, well: { light: "#CFDDD1", dark: "#2E4033" }, ink: { light: "#2F4231", dark: "#EEF3EE" }, gray: { light: "#2F4231CC", dark: "#EEF3EEB3" } });
// The holidays, with the names and dates of the Gnomework page: key, name, how many days, first day in the year y. HOLIDAYS picks which ones show.
const easter = y => { const a = y % 19, b = Math.floor(y / 100), c = y % 100, h = (19 * a + b - (b >> 2) - Math.floor((b - Math.floor((b + 8) / 25) + 1) / 3) + 15) % 30, l = (32 + 2 * (b % 4) + 2 * (c >> 2) - h - (c % 4)) % 7, p = h + l - 7 * Math.floor((a + 11 * h + 22 * l) / 451) + 114; return dayAt(y, Math.floor(p / 31), (p % 31) + 1); };
const on = (month, day) => y => [dayAt(y, month, day)], moves = table => y => (table[y] || "").split(" ").filter(Boolean).map(x => dayAt(y, ...x.split("-").map(Number)));
const DATES = [["newyear", "New Year's", 1, on(1, 1)], ["lunar", "Lunar New Year", 1, moves({ 2027: "2-6", 2028: "1-26", 2029: "2-13", 2030: "2-2" })], ["mardigras", "Mardi Gras", 1, y => [easter(y) - 47]], ["valentine", "Valentine's Day", 1, on(2, 14)], ["stpatrick", "St. Patrick's Day", 1, on(3, 17)],
  ["eid", "Eid", 1, moves({ 2027: "3-9 5-16", 2028: "2-26 5-5", 2029: "2-14 4-24", 2030: "2-4 4-13" })], ["easter", "Easter", 1, y => [easter(y)]], ["juneteenth", "Juneteenth", 1, on(6, 19)], ["july4", "July 4th", 1, on(7, 4)], ["diwali", "Diwali", 1, moves({ 2027: "10-29", 2028: "10-17", 2029: "11-5", 2030: "10-26", 2031: "11-14", 2032: "11-2" })], ["halloween", "Halloween", 1, on(10, 31)],
  ["muertos", "D\u00EDa de los Muertos", 2, on(11, 1)], ["thanksgiving", "Thanksgiving", 1, y => [dayAt(y, 11, 22 + ((11 - new Date(Date.UTC(y, 10, 1)).getUTCDay()) % 7))]], ["hanukkah", "Hanukkah", 8, moves({ 2026: "12-4", 2027: "12-24", 2028: "12-12", 2029: "12-1", 2030: "12-20", 2031: "12-9", 2032: "11-27" })], ["christmas", "Christmas", 1, on(12, 25)], ["kwanzaa", "Kwanzaa", 7, on(12, 26)]];
const holidays = today => { const y = new Date(today * DAY).getUTCFullYear(); return DATES.filter(d => HOLIDAYS.includes(d[0])).flatMap(([, name, long, first]) => [y - 1, y, y + 1].flatMap(first).filter(a => a + long > today).map(a => ({ t: name, holiday: true, all: true, a, b: a + long, u: "", day: Math.max(today, a) }))).sort((p, q) => p.day - q.day); };
const EVERY = 30, LATE = (EVERY - 1) * 60000, HOUR = 3600000, LEFT = { maxWidth: "infinity", frameAlign: "leading" }, P = { privacy: true };
// calendar.google.com opens the Google Calendar app at that event or that day, and the website where there is no app.
const CALENDAR = "https://calendar.google.com/calendar/", safe = u => { const m = /^https:\/\/(?:www|calendar)\.google\.com\/calendar\/event\?eid=([\w-]+)/.exec(u); return m ? CALENDAR + "event?eid=" + m[1] : ""; };
const dayLink = day => CALENDAR + "r/day/" + new Date(day * DAY).toISOString().slice(0, 10).split("-").map(Number).join("/");
// With no event Google leaves the list out. Another shape is a failure. An event with no title says nothing, so it stays out.
const rowsOf = d => { if (d && d.timeZone && d.events === undefined && !d.nextPageToken) return [];
  if (!d || !Array.isArray(d.events)) throw new Error("list_events gave another shape");
  return d.events.filter(e => e && e.summary && e.status !== "cancelled" && !/^(focus_?time|working_?location)$/i.test(e.eventType || "") && !e.attendees?.some?.(p => p?.self && p.responseStatus === "declined"))
    .map(e => { const all = !!e.start?.date; return { t: String(e.summary).trim(), all, a: all ? dayOf(e.start.date) : Date.parse(e.start?.dateTime), b: all ? dayOf(e.end?.date ?? e.start.date) : Date.parse(e.end?.dateTime), u: safe(e.htmlLink) }; }).filter(e => (e.all ? e.a >= 0 : e.b > e.a)); };
// What is still to come, in the order of the days: the timed ones first, then what lasts the whole day.
// The next 3 holidays come along, however far off. One that the calendar names itself on that day shows once.
const soon = (ctx, today) => holidays(today).filter(h => !ctx.state.events.some(e => e.t.toLowerCase().includes(h.t.toLowerCase().replace(/'s day$/, "")) && (e.all ? e.a : dayOf(e.a, ctx.timeZone)) === h.a)).slice(0, 3);
// A calendar that did not answer is named as a row of its own, so that a gap never looks like a free day.
const missing = ({ state: { missed: n } }, today) => (n ? [{ t: n + (n === 1 ? " calendar" : " calendars") + " not read", holiday: true, note: true, all: false, a: 0, b: 0, u: "", day: today }] : []);
const ahead = ctx => { const now = ctx.now, today = dayOf(now, ctx.timeZone);
  return ctx.state.events.map(e => ({ ...e, day: Math.max(today, e.all ? e.a : dayOf(e.a, ctx.timeZone)) })).filter(e => (e.all ? Math.max(e.b, e.a + 1) > today : e.b > now) && e.day < today + DAYS)
    .concat(soon(ctx, today), missing(ctx, today)).sort((x, y) => x.day - y.day || x.all - y.all || x.a - y.a); };
const failed = ctx => !!ctx.loadError && ctx.now - ctx.state.at > LATE;
const whenOf = (ctx, e) => { const today = dayOf(ctx.now, ctx.timeZone), off = e.day - today, clock = formatOf(ctx.locale, { hour: "numeric", minute: "2-digit", hour12: ctx.units.hours === 12, timeZone: ctx.timeZone });
  const on = !e.all && e.a <= ctx.now, day = off === 0 ? "" : off < 7 ? sayDay(e.day, ctx.locale, { weekday: "short" }) : sayDay(e.day, ctx.locale, { month: "short", day: "numeric" });
  if (e.note) return { on: false, day: "", time: "Try later", end: "" };
  if (e.holiday) return { on: false, day: off === 0 ? "Today" : off === 1 ? "Tomorrow" : (off < 7 ? day : sayDay(e.day, ctx.locale, { month: "short", day: "numeric" })), time: off > 1 ? "in " + off + " days" : "", end: "" };
  return { on, day, time: e.all ? "All day" : on ? "Now" : clock.format(new Date(e.a)), end: e.all ? "" : clock.format(new Date(e.b)) }; };

widget = {
  layout: 2,
  initialState: { events: [], at: 0, missed: 0, read: 0, found: 0, dawn: 0 }, refreshMinutes: EVERY,
  leftOut: { small: ["refresh"], medium: ["refresh"] },
  async load(ctx) {
    // Each calendar of the household, as the Gnomework page reads them: 1 call for the list, 7 at most for the events.
    const list = (await connector.call("list_calendars", {})).data;
    if (!list || !Array.isArray(list.calendars)) throw new Error("list_calendars gave another shape");
    const off = LEAVE_OUT.map(x => x.trim().toLowerCase()), ids = list.calendars.filter(c => !off.includes(String(c?.summary || "").trim().toLowerCase())).map(c => String(c?.id || "")).filter(id => id && !/#holiday@|group\.v\.calendar/.test(id)).slice(0, 7);
    const today = dayOf(ctx.now, ctx.timeZone), at = day => new Date(day * DAY).toISOString().slice(0, 10) + "T00:00:00";
    // One after the other: the iPhone gets no 2 questions of the same tool at once. None starts after 12 s, and one that did not answer is counted as missed.
    const got = [], from = Date.now();
    for (const calendarId of ids.length ? ids : ["primary"]) { try { if (Date.now() - from > 12000) throw new Error("no time left");
      const { data } = await connector.call("list_events", { calendarId, startTime: at(today), endTime: at(today + 14), timeZone: ctx.timeZone, orderBy: "startTime", pageSize: 25 }); got.push({ value: rowsOf(data), found: data.events?.length ?? 0 }); } catch (reason) { got.push({ reason }); } }
    if (got.every(r => r.reason)) throw got[0].reason;
    const seen = new Set(), all = got.flatMap(r => r.value || []).filter(e => { const key = e.t.toLowerCase() + e.a; return !seen.has(key) && seen.add(key); });   // 1 event in 2 calendars shows once
    ctx.state.events = all.sort((x, y) => (x.all ? x.a * DAY : x.a) - (y.all ? y.a * DAY : y.a)).slice(0, 30); ctx.state.at = ctx.now; ctx.state.missed = got.filter(r => r.reason).length; ctx.state.read = got.length - ctx.state.missed; ctx.state.found = got.reduce((n, r) => n + (r.found ?? 0), 0);
  },
  // One picture ahead, for the new day, and no more: the Home Screen has little memory, so that one has the simpler drawing of her.
  // A tap on that picture keeps its state. So the state holds the moment of the picture, never a plain yes or no: that one stayed on, and she was gone all day.
  timeline(ctx) { const at = new Date(ctx.now).setHours(24, 0, 1); return [{ at, state: { dawn: at } }]; },
  relevantNow(ctx) { return ctx.state.events.some(e => !e.all && ctx.now >= e.a - HOUR / 2 && ctx.now < e.a); },
  actions: { async refresh(ctx) { await widget.load(ctx); } },
  render(ctx) {
    const W = ctx.width, H = ctx.height, f = ctx.family, s = ctx.state, today = dayOf(ctx.now, ctx.timeZone), rows = ahead(ctx), small = f === "small", medium = f === "medium", wide = f === "extraWide", xl = f === "extraLarge";
    const root = { ...base, fullBleed: true, padding: 0, align: "topLeading", design: "rounded" }, say = o => sayDay(today, ctx.locale, o), short = say({ weekday: "short" }) + " " + say({ day: "numeric" });
    const face = size => gnome(size, ctx.now === s.dawn ? ASLEEP : GNOME);
    const at = (align, o, ...kids) => VStack({ ...FULL, frameAlign: align, ...o }, kids);
    const her = size => at("bottomTrailing", {}, face(size));
    const again = at("topTrailing", { padding: { top: 16, trailing: 20 } }, round("arrow-clockwise", "Refresh", "refresh", {}, { frameAlign: "trailing" }));
    const mine = rows.filter(e => e.day === today && !e.holiday).length;
    // The next 7 days: the date of each, today filled, and a dot under a day that has something. A tap opens that day in Google Calendar.
    const week = HStack({ spacing: 0, height: 74, maxWidth: "infinity" }, Array.from({ length: 7 }, (_, i) => { const n = rows.filter(e => !e.note && e.day === today + i).length;
      return Link(dayLink(today + i), VStack({ spacing: 5, maxWidth: "infinity" }, t(sayDay(today + i, ctx.locale, { weekday: "short" }), 13, i ? "regular" : "bold"),
        ZStack({ width: 34, height: 34, background: i ? well : ink, clip: "circle" }, t(sayDay(today + i, ctx.locale, { day: "numeric" }), 15, i ? "semibold" : "bold", { color: i ? ink : ground })), Circle({ width: 6, height: 6, fill: ink, hidden: !n, label: "Something on" }))); }));
    const free = failed(ctx) ? "Not loaded" : !s.at ? "One moment" : s.missed ? "Some missing" : !s.found ? "No events found" : "Free today";
    if (!rows.length) { const [big, note] = failed(ctx) ? ["No calendar", "Not loaded"] : !s.at ? ["Hello", "One moment"] : [s.found ? "All clear" : "No events", "Next " + DAYS + " days"];
      const size = small ? 70 : medium ? 122 : f === "large" ? 160 : wide ? 300 : 280;
      return ZStack(root, her(size), at("topLeading", { align: "leading", spacing: 6, padding: 20 }, second(small ? short : say({ weekday: "long", month: "short", day: "numeric" })), t(big, small ? 20 : medium ? 28 : 34, "bold", { accentable: true, width: small ? 122 : medium ? 182 : 250, frameAlign: "leading", minScale: 0.75 }), second(note),
        small || medium || !s.at || failed(ctx) ? null : VStack({ padding: { top: wide ? 30 : 10 }, width: wide ? 380 : W - 40 }, week)), small || medium ? null : again, small || medium ? doors(W, H, PAGE || dayLink(today)) : door("bottomTrailing", { bottom: 8, trailing: 8 }, size, size - 8, PAGE || dayLink(today))); }
    const line = (e, size) => { const w = whenOf(ctx, e); return second(w.on ? "Now \u00B7 to " + w.end : (w.day ? w.day + (w.time ? " \u00B7 " : "") : "") + (e.holiday ? w.time : w.day && e.all ? "all day" : w.time), size, e.holiday ? {} : P); };
    const tap = (e, node) => (e.note ? node : Link(e.u || dayLink(e.day), node));
    if (small) return ZStack(root, her(72), List({ id: "day", spacing: 0, padding: { top: 12, horizontal: 20, bottom: 16 } }, Header({ height: 32 }, t(short, 15, "semibold", { ...LEFT, minScale: 0.85 })),
      rows.map(e => { const w = whenOf(ctx, e); return VStack({ align: "leading", spacing: 4, height: H - 60, maxWidth: "infinity", frameAlign: "topLeading" }, t(e.t, 15, "bold", { ...P, lineLimit: 2, textAlign: "leading", accentable: true, ...LEFT }),
        VStack({ align: "leading", spacing: 4, width: 68, frameAlign: "leading" }, w.day ? second(w.day, 13, { ...P, minScale: 0.8 }) : null, w.time ? second(w.time, 13, { ...P, minScale: 0.8 }) : null)); })), doors(W, H, PAGE || dayLink(today)));
    // A long name in a narrow row: the time goes before it, and both share the 2 lines.
    const row = (h, size, room) => e => { const w = whenOf(ctx, e), gap = { align: "leading", spacing: size > 13 ? 6 : 4, height: h, ...LEFT };
      // From large on, a holiday says at the end of its row how far off it is.
      if (e.holiday && !e.note && !medium) return tap(e, VStack(gap, t(e.t, size, "semibold", LEFT), HStack({ spacing: 8, maxWidth: "infinity" }, second(w.day, size, LEFT), w.time ? second(w.time, size, { width: 84, frameAlign: "trailing" }) : null)));
      if (e.t.length <= room) return tap(e, VStack(gap, t(e.t, size, "semibold", { ...P, ...LEFT }), line(e, size)));
      return tap(e, VStack(gap, t((w.day ? w.day + " " : "") + (w.day && e.all ? "" : w.time + " ") + "\u00B7 " + e.t, size, "semibold", { ...P, lineLimit: 2, textAlign: "leading", ...LEFT }))); };
    if (medium) return ZStack(root, at("bottomLeading", { padding: { leading: 8 } }, face(122)),
      List({ id: "day", spacing: 0, padding: { top: 16, bottom: 18, trailing: 20, leading: 142 } }, Header({ height: 32 }, home(t(rows.length > 2 ? short : !mine ? free : say({ weekday: "short", month: "short", day: "numeric" }), 15, "bold", { ...LEFT, height: 32, minScale: 0.85, accentable: true }), PAGE || dayLink(today))), rows.map(row(48, 13, 21))), door("topLeading", { top: 16, leading: 16 }, 112, H - 32, PAGE || dayLink(today)));
    // From large on: the day's count beside her on a green hill, then the rows.
    const few = rows.length < (xl ? 4 : 3), pitch = few ? 56 : 0, band = wide ? H : few ? H - (xl ? 140 : 49) - rows.length * pitch : xl ? 140 : 117, colW = wide ? 339 : W;
    const open = PAGE ? HStack({ height: xl || wide ? 36 : 32, padding: { horizontal: 16 }, background: ink, clip: "capsule" }, t("Open Gnomework", 15, "semibold", { color: ground })) : null;
    // All of the hill and the title of the list take a tap: to the household's page, else to today in Google Calendar. Where nothing takes it, the iPhone opens the chat that made the widget.
    const to = PAGE || dayLink(today), title = home(t("Coming up", 17, "semibold", { ...LEFT, height: 32 }), to);
    const count = mine ? mine + (mine === 1 ? " thing" : " things") + " today" : free;
    const words = VStack({ align: "leading", spacing: 2 }, second(say({ weekday: "long", month: "short", day: "numeric" })), t(count, 28, "bold", { contentTransition: "numericText", accentable: true }), (xl || wide) && !PAGE && s.read ? second(s.read + (s.read === 1 ? " calendar, " : " calendars, ") + s.found + (s.found === 1 ? " event" : " events")) : null);
    const hill = (w, h, size, pad) => ZStack({ align: "topLeading", width: w, height: h, background: well, clip: undefined }, VStack({ width: w, height: h, frameAlign: "bottomTrailing" }, face(size)), mat(w, h, pad.top, VStack({ align: "leading", spacing: xl || wide ? 14 : 8 }, words, open), to));
    if (wide) return HStack({ ...root, spacing: 0, align: "top" }, hill(colW, H, 214, { top: 20 }), VStack({ spacing: 8, ...FULL, padding: { top: 16, bottom: 14, leading: 32, trailing: 20 } }, week, ZStack({ align: "topTrailing", ...FULL }, List({ id: "day", spacing: 0 }, Header({ height: 32, padding: { trailing: 32 } }, title), rows.map(row(Math.floor((H - 144) / (H < 380 ? 3 : 4)), 15, 32))), round("arrow-clockwise", "Refresh", "refresh", {}, { frameAlign: "trailing" }))));
    const body = H - band - (xl ? 12 : 4) - (xl ? 14 : 13) - (xl ? 82 : 0), n = xl ? 5 : 4;
    return VStack({ ...root, spacing: 0, align: "leading" }, hill(W, band, few ? Math.min(240, band - 72) : xl ? 118 : 106, { top: 16 }),
      VStack({ spacing: 8, ...FULL, padding: { top: xl ? 12 : 4, bottom: xl ? 14 : 13, horizontal: 20 } }, xl ? week : null, ZStack({ align: "topTrailing", ...FULL }, List({ id: "day", spacing: 0 }, Header({ height: 32, padding: { trailing: 32 } }, title), rows.map(row(pitch || Math.floor((body - 32) / n), xl || few ? 15 : 13, xl || few ? 32 : 42))), round("arrow-clockwise", "Refresh", "refresh", {}, { frameAlign: "trailing" }))));
  },
  extraWide: ctx => widget.render(ctx),
  lockScreen: {
    circular: ctx => { const n = ahead(ctx).filter(e => !e.holiday && e.day === dayOf(ctx.now, ctx.timeZone)).length; return VStack({ spacing: 0 }, ctx.state.at ? Text(String(n), { font: 20, weight: "bold", ...P }) : Icon("calendar", { font: 20 }), Text("today", { font: 13, lineLimit: 1, minScale: 0.8 })); },
    rectangular: ctx => { const e = ahead(ctx)[0], w = e && whenOf(ctx, e); return VStack({ align: "leading", spacing: 0, maxWidth: "infinity", frameAlign: "leading" }, Text("Gnomework", { font: 15, weight: "semibold" }),
      Text(e ? e.t : ctx.state.at ? "All clear" : "One moment", { font: 15, lineLimit: 1, ...P }), Text(e ? [w.day, w.time].filter(Boolean).join(" \u00B7 ") : sayDay(dayOf(ctx.now, ctx.timeZone), ctx.locale), { font: 15, lineLimit: 1, color: "secondary", ...P })); },
    inline: ctx => { const e = ahead(ctx)[0], w = e && whenOf(ctx, e); return Text(e ? (w.day || w.time) + " " + e.t : "All clear", { lineLimit: 1, ...P }); },
  },
};
