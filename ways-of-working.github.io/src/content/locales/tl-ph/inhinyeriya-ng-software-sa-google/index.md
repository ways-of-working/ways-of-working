# Inhinyeriya ng software sa Google

https://arxiv.org/ftp/arxiv/papers/1702/1702.01715.pdf

Inililista at inilalarawan namin ang mga pangunahing kasanayan sa inhinyeriya ng software ng Google.

Ang Source Repository:

* Karamihan ng code ng Google ay nakaimbak sa iisang pinag-isang source-code repository, at maaaring ma-access ng lahat ng inhinyero.

* Halos lahat ng pagbuo ay nangyayari sa "head" ng repository, hindi sa mga branch.

* Ang mga awtomatikong sistema ay madalas na nagpapatakbo ng mga test.

* Ang mga code tree ay may mga may-ari, at anumang pagbabago sa code sa tree ay dapat aprubahan ng isang may-ari.

Ang Build System:

* Ang bawat hakbang ng build ay dapat "hermetic": nakadepende lamang ito sa mga ipinahayag nitong input.

* Ang bawat hakbang ng build ay deterministiko, kaya ang mga resulta ay maaaring i-cache "sa cloud", at mabilis ang mga rebuild.

* Ang bawat subtree ay maaaring magkaroon ng mga presubmit check.

Code Review:

* Gumawa ang Google ng mahuhusay na web-based na kasangkapan para sa code review.

* Ang lahat ng pagbabago sa pangunahing source code repository ay DAPAT suriin ng kahit isa pang inhinyero.

* Ang mga talakayan sa code review para sa bawat proyekto ay awtomatikong kinokopya sa mailing list ng proyekto.

* Mayroong "experimental" na bahagi ng repository kung saan hindi ipinapatupad ang karaniwang mga kinakailangan sa code review.

* Hinihikayat ang mga inhinyero na panatilihing maliit ang bawat pagbabago.

* Ang mas malalaking hamon ay mas mainam na hatiin sa mas maliliit na pagbabago na madaling masuri nang isang upuan lamang.

Pagsubok (Testing):

* Mahigpit na hinihikayat at malawakang isinasagawa ang unit testing.

* Malawakan ding isinasagawa ang integration testing at regression testing.

* Ang mga Presubmit Check ay maaaring awtomatikong ipatupad bilang bahagi ng proseso ng code review at commit.

* Ang load testing bago ang deployment ay kinakailangan din (de rigueur) sa Google.

* Ang Google ay may mga awtomatikong kasangkapan para sukatin ang test coverage.

Pagsubaybay sa bug:

* Sinusubaybayan namin ang mga bug, kahilingan sa feature, isyu ng customer, at mga proseso (tulad ng mga release o gawaing paglilinis).
