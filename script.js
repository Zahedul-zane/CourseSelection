const fallbackCourses = [
    "CSE101 (Sec 1) - MAR [M 10:10 AM - 11:40 AM]",
    "CSE101 (Sec 1) - MAR [W 10:10 AM - 11:40 AM]",
    "CSE101 (Sec 2) - MIR [W 10:10 AM - 11:40 AM]",
    "CSE101 (Sec 2) - MIR [M 10:10 AM - 11:40 AM]",
    "CSE101 (Sec 3) - AUR [T 04:50 PM - 06:20 PM]",
    "CSE101 (Sec 3) - AUR [R 04:50 PM - 06:20 PM]",
    "CSE101 (Sec 4) - SJA [W 08:30 AM - 10:00 AM]",
    "CSE101 (Sec 4) - SJA [M 08:30 AM - 10:00 AM]",
    "CSE101 (Sec 5) - TZE [S 03:10 PM - 04:40 PM]",
    "CSE101 (Sec 5) - TZE [T 03:10 PM - 04:40 PM]",
    "CSE101 (Sec 6) - TZE [T 04:50 PM - 06:20 PM]",
    "CSE101 (Sec 6) - TZE [S 04:50 PM - 06:20 PM]",
    "CSE101 (Sec 7) - AQUIB [S 03:10 PM - 04:40 PM]",
    "CSE101 (Sec 7) - AQUIB [T 03:10 PM - 04:40 PM]",
    "CSE101 (Sec 8) - AQUIB [T 04:50 PM - 06:20 PM]",
    "CSE101 (Sec 8) - AQUIB [S 04:50 PM - 06:20 PM]",
    "CSE101 (Sec 9) - SGA [T 03:10 PM - 04:40 PM]",
    "CSE101 (Sec 9) - SGA [R 03:10 PM - 04:40 PM]",
    "CSE101 (Sec 10) - ARSA [W 01:30 PM - 03:00 PM]",
    "CSE101 (Sec 10) - ARSA [M 01:30 PM - 03:00 PM]",
    "CSE101 (Sec 11) - TBA [M 04:50 PM - 06:20 PM]",
    "CSE101 (Sec 11) - TBA [W 04:50 PM - 06:20 PM]",
    "CSE101 (Sec 12) - TBA [W 04:50 PM - 06:20 PM]",
    "CSE101 (Sec 12) - TBA [M 04:50 PM - 06:20 PM]",
    "CSE101 (Sec 13) - TBA [M 04:50 PM - 06:20 PM]",
    "CSE101 (Sec 13) - TBA [W 04:50 PM - 06:20 PM]",
    "CSE101 (Sec 14) - TBA [R 04:50 PM - 06:20 PM]",
    "CSE101 (Sec 14) - TBA [S 04:50 PM - 06:20 PM]",
    "CSE101 (Sec 15) - TBA [S 04:50 PM - 06:20 PM]",
    "CSE101 (Sec 15) - TBA [R 04:50 PM - 06:20 PM]",
    "CSE101 (Sec 16) - TBA [R 03:10 PM - 04:40 PM]",
    "CSE101 (Sec 16) - TBA [S 03:10 PM - 04:40 PM]",
    "CSE101 (Sec 17) - TBA [R 04:50 PM - 06:20 PM]",
    "CSE101 (Sec 17) - TBA [T 04:50 PM - 06:20 PM]",
    "CSE101 (Sec 18) - TBA [W 04:50 PM - 06:20 PM]",
    "CSE101 (Sec 18) - TBA [M 04:50 PM - 06:20 PM]",
    "CSE101 (Sec 19) - TBA [M 04:50 PM - 06:20 PM]",
    "CSE101 (Sec 19) - TBA [W 04:50 PM - 06:20 PM]",
    "CSE102 (Sec 1) - FZRN [R 04:50 PM - 06:20 PM]",
    "CSE102 (Sec 1) - FZRN [T 04:50 PM - 06:20 PM]",
    "CSE102 (Sec 2) - MAHCY [M 08:30 AM - 10:00 AM]",
    "CSE102 (Sec 2) - MAHCY [W 08:30 AM - 10:00 AM]",
    "CSE102 (Sec 3) - TBA [R 04:50 PM - 06:20 PM]",
    "CSE102 (Sec 3) - TBA [S 04:50 PM - 06:20 PM]",
    "CSE103 (Sec 1) - TJ [MW 11:50 AM - 01:20 PM]",
    "CSE103 (Sec 1) - TJ [T 10:10 AM - 01:10 PM]",
    "CSE103 (Sec 2) - DMIM [R 08:30 AM - 11:30 AM]",
    "CSE103 (Sec 2) - DMIM [ST 08:30 AM - 10:00 AM]",
    "CSE103 (Sec 3) - DAHF [ST 11:50 AM - 01:20 PM]",
    "CSE103 (Sec 3) - DAHF [M 04:50 PM - 07:50 PM]",
    "CSE103 (Sec 4) - DAHF [S 08:00 AM - 11:00 AM]",
    "CSE103 (Sec 4) - DAHF [MW 03:10 PM - 04:40 PM]",
    "CSE103 (Sec 5) - MRJ [ST 01:30 PM - 03:00 PM]",
    "CSE103 (Sec 5) - MRJ [R 04:50 PM - 06:50 PM]",
    "CSE103 (Sec 6) - PC [R 01:30 PM - 03:00 PM]",
    "CSE103 (Sec 6) - PC [W 03:10 PM - 06:20 PM]",
    "CSE103 (Sec 6) - PC [S 01:30 PM - 03:00 PM]",
    "CSE103 (Sec 7) - RIFAT [T 08:00 AM - 11:00 AM]",
    "CSE103 (Sec 7) - RIFAT [SR 10:10 AM - 11:40 AM]",
    "CSE103 (Sec 8) - MIR [T 04:50 PM - 07:50 PM]",
    "CSE103 (Sec 8) - MIR [SR 10:10 AM - 11:40 AM]",
    "CSE103 (Sec 9) - KMSK [S 08:00 AM - 11:00 AM]",
    "CSE103 (Sec 9) - KMSK [TR 08:30 AM - 10:00 AM]",
    "CSE103 (Sec 10) - MAMRD [MW 03:10 PM - 04:40 PM]",
    "CSE103 (Sec 10) - MAMRD [R 03:10 PM - 06:10 PM]",
    "CSE103 (Sec 11) - DHMAI [S 01:30 PM - 03:00 PM]",
    "CSE103 (Sec 11) - DHMAI [R 01:30 PM - 03:00 PM]",
    "CSE103 (Sec 11) - DHMAI [W 01:30 PM - 04:30 PM]",
    "CSE103 (Sec 12) - MMSY [MW 08:30 AM - 10:00 AM]",
    "CSE103 (Sec 12) - MI [S 08:30 AM - 11:30 AM]",
    "CSE103 (Sec 13) - TBA [TR 04:50 PM - 06:20 PM]",
    "CSE103 (Sec 13) - TBA [S 04:50 PM - 07:50 PM]",
    "CSE103 (Sec 14) - TBA [W 04:50 PM - 07:50 PM]",
    "CSE103 (Sec 14) - TBA [S 08:30 AM - 10:00 AM]",
    "CSE103 (Sec 14) - TBA [R 08:30 AM - 10:00 AM]",
    "CSE103 (Sec 15) - TBA [R 10:10 AM - 11:40 AM]",
    "CSE103 (Sec 15) - TBA [S 10:10 AM - 11:40 AM]",
    "CSE103 (Sec 15) - TBA [M 08:00 AM - 10:00 AM]",
    "CSE106 (Sec 1) - MHAK [ST 10:10 AM - 11:40 AM]",
    "CSE106 (Sec 2) - MHAK [MW 10:10 AM - 11:40 AM]",
    "CSE106 (Sec 3) - MHAK [ST 01:30 PM - 03:00 PM]",
    "CSE106 (Sec 4) - MHAK [MW 01:30 PM - 03:00 PM]",
    "CSE106 (Sec 5) - DSU [MW 01:30 PM - 03:00 PM]",
    "CSE106 (Sec 6) - DTS [MW 08:30 AM - 10:00 AM]",
    "CSE106 (Sec 7) - TBA [SR 04:50 PM - 06:20 PM]",
    "CSE106 (Sec 8) - TBA [SR 04:50 PM - 06:20 PM]",
    "CSE106 (Sec 9) - AASR [MW 10:10 AM - 11:40 AM]",
    "CSE106 (Sec 10) - AASR [MW 01:30 PM - 03:00 PM]",
    "CSE106 (Sec 11) - SDNA [MW 03:10 PM - 04:40 PM]",
    "CSE106 (Sec 12) - PC [MW 01:30 PM - 03:00 PM]",
    "CSE106 (Sec 13) - MAHCY [SR 01:30 PM - 03:00 PM]",
    "CSE106 (Sec 14) - MOON [MW 08:30 AM - 10:00 AM]",
    "CSE106 (Sec 15) - TBA [T 08:30 AM - 10:00 AM]",
    "CSE106 (Sec 15) - TBA [R 08:30 AM - 10:00 AM]",
    "CSE106 (Sec 16) - TBA [SR 04:50 PM - 06:20 PM]",
    "CSE106 (Sec 17) - TBA [R 10:10 AM - 11:40 AM]",
    "CSE106 (Sec 17) - TBA [S 10:10 AM - 11:40 AM]",
    "CSE106 (Sec 18) - TBA [R 08:30 AM - 10:00 AM]",
    "CSE106 (Sec 18) - TBA [T 08:30 AM - 10:00 AM]",
    "CSE108 (Sec 1) - RIFAT [MW 04:50 PM - 06:20 PM]",
    "CSE108 (Sec 1) - RIFAT [M 01:30 PM - 03:30 PM]",
    "CSE108 (Sec 2) - MOON [S 08:00 AM - 10:00 AM]",
    "CSE108 (Sec 2) - MOON [TR 08:30 AM - 10:00 AM]",
    "CSE108 (Sec 3) - TBA [SR 01:30 PM - 03:00 PM]",
    "CSE108 (Sec 3) - TBA [S 04:50 PM - 06:50 PM]",
    "CSE108 (Sec 4) - TBA [M 04:50 PM - 06:50 PM]",
    "CSE108 (Sec 4) - TBA [S 11:50 AM - 01:20 PM]",
    "CSE108 (Sec 4) - TBA [R 11:50 AM - 01:20 PM]",
    "CSE108 (Sec 5) - TBA [SR 03:10 PM - 04:40 PM]",
    "CSE108 (Sec 5) - TBA [T 08:00 AM - 10:00 AM]",
    "CSE110 (Sec 1) - DMRH [M 03:10 PM - 06:10 PM]",
    "CSE110 (Sec 1) - DMRH [MW 01:30 PM - 03:00 PM]",
    "CSE110 (Sec 2) - MKR [W 01:30 PM - 04:30 PM]",
    "CSE110 (Sec 2) - MKR [ST 01:30 PM - 03:00 PM]",
    "CSE110 (Sec 3) - IMRAN [W 04:50 PM - 07:50 PM]",
    "CSE110 (Sec 3) - IMRAN [T 01:30 PM - 03:00 PM]",
    "CSE110 (Sec 3) - IMRAN [R 01:30 PM - 03:00 PM]",
    "CSE110 (Sec 4) - FZRN [R 08:00 AM - 10:00 AM]",
    "CSE110 (Sec 4) - FZRN [R 11:50 AM - 01:20 PM]",
    "CSE110 (Sec 4) - FZRN [T 11:50 AM - 01:20 PM]",
    "CSE110 (Sec 5) - SABBIR [R 08:00 AM - 11:00 AM]",
    "CSE110 (Sec 5) - SABBIR [ST 08:30 AM - 10:00 AM]",
    "CSE110 (Sec 6) - PROMA [SR 08:30 AM - 10:00 AM]",
    "CSE110 (Sec 6) - PROMA [T 08:00 AM - 11:00 AM]",
    "CSE110 (Sec 7) - PROMA [TR 04:50 PM - 06:20 PM]",
    "CSE110 (Sec 7) - PROMA [T 11:50 AM - 02:50 PM]",
    "CSE110 (Sec 8) - SUDDIN [SR 01:30 PM - 03:00 PM]",
    "CSE110 (Sec 8) - SUDDIN [T 03:10 PM - 06:10 PM]",
    "CSE110 (Sec 9) - TBA [W 01:30 PM - 03:30 PM]",
    "CSE110 (Sec 9) - TBA [T 08:30 AM - 10:00 AM]",
    "CSE110 (Sec 9) - TBA [R 08:30 AM - 10:00 AM]",
    "CSE200 (Sec 1) - AASR [S 10:10 AM - 12:10 PM]",
    "CSE200 (Sec 2) - FZRN [W 11:50 AM - 01:50 PM]",
    "CSE200 (Sec 3) - TBA [T 04:50 PM - 06:50 PM]",
    "CSE200 (Sec 4) - MAHCY [T 08:00 AM - 10:00 AM]",
    "CSE200 (Sec 5) - RIFAT [W 01:30 PM - 03:30 PM]",
    "CSE200 (Sec 6) - KMSK [R 01:30 PM - 03:30 PM]",
    "CSE200 (Sec 7) - MAMRD [T 01:30 PM - 03:30 PM]",
    "CSE200 (Sec 8) - MYMA [M 04:50 PM - 06:50 PM]",
    "CSE200 (Sec 9) - TBA [M 01:30 PM - 03:30 PM]",
    "CSE200 (Sec 10) - TBA [M 01:30 PM - 03:30 PM]",
    "CSE200 (Sec 11) - TBA [M 08:00 AM - 10:00 AM]",
    "CSE200 (Sec 12) - TBA [M 08:00 AM - 10:00 AM]",
    "CSE200 (Sec 13) - TBA [M 03:10 PM - 05:10 PM]",
    "CSE200 (Sec 14) - TBA [M 03:10 PM - 05:10 PM]",
    "CSE200 (Sec 15) - TBA [M 04:50 PM - 06:50 PM]",
    "CSE200 (Sec 16) - TBA [M 04:50 PM - 06:50 PM]",
    "CSE200 (Sec 17) - TBA [M 10:10 AM - 12:10 PM]",
    "CSE200 (Sec 18) - TBA [M 10:10 AM - 12:10 PM]",
    "CSE200 (Sec 19) - TBA [W 10:10 AM - 12:10 PM]",
    "CSE207 (Sec 1) - MI [MW 10:10 AM - 11:40 AM]",
    "CSE207 (Sec 1) - MI [T 10:10 AM - 12:10 PM]",
    "CSE207 (Sec 2) - MI [T 01:30 PM - 03:30 PM]",
    "CSE207 (Sec 2) - MI [MW 08:30 AM - 10:00 AM]",
    "CSE207 (Sec 3) - DAKP [ST 01:30 PM - 03:00 PM]",
    "CSE207 (Sec 3) - DAKP [R 01:30 PM - 03:30 PM]",
    "CSE207 (Sec 4) - ATIQ [R 10:10 AM - 12:10 PM]",
    "CSE207 (Sec 4) - ATIQ [ST 11:50 AM - 01:20 PM]",
    "CSE207 (Sec 5) - ATIQ [MW 01:30 PM - 03:00 PM]",
    "CSE207 (Sec 5) - ATIQ [R 04:50 PM - 06:50 PM]",
    "CSE207 (Sec 6) - AASR [ST 08:30 AM - 10:00 AM]",
    "CSE207 (Sec 6) - AASR [R 08:00 AM - 10:00 AM]",
    "CSE207 (Sec 7) - TBA [M 04:50 PM - 06:50 PM]",
    "CSE207 (Sec 7) - TBA [MW 01:30 PM - 03:00 PM]",
    "CSE207 (Sec 8) - TBA [MW 03:10 PM - 04:40 PM]",
    "CSE207 (Sec 8) - TBA [W 04:50 PM - 06:50 PM]",
    "CSE207 (Sec 9) - RIFAT [S 01:30 PM - 03:30 PM]",
    "CSE207 (Sec 9) - RIFAT [SR 08:30 AM - 10:00 AM]",
    "CSE207 (Sec 10) - MIR [SR 04:50 PM - 06:20 PM]",
    "CSE207 (Sec 10) - MIR [W 03:10 PM - 05:10 PM]",
    "CSE207 (Sec 11) - MYMA [T 01:30 PM - 03:30 PM]",
    "CSE207 (Sec 11) - MYMA [TR 04:50 PM - 06:20 PM]",
    "CSE207 (Sec 12) - MMLI [MW 01:30 PM - 03:00 PM]",
    "CSE207 (Sec 12) - MMLI [W 04:50 PM - 06:50 PM]",
    "CSE207 (Sec 13) - TBA [S 08:30 AM - 10:00 AM]",
    "CSE207 (Sec 13) - TBA [W 08:00 AM - 10:00 AM]",
    "CSE207 (Sec 13) - TBA [R 08:30 AM - 10:00 AM]",
    "CSE209 (Sec 1) - SJ [R 08:00 AM - 10:00 AM]",
    "CSE209 (Sec 1) - SJ [MW 08:30 AM - 10:00 AM]",
    "CSE209 (Sec 2) - ALI [ST 01:30 PM - 03:00 PM]",
    "CSE209 (Sec 2) - ALI [R 01:30 PM - 03:30 PM]",
    "CSE209 (Sec 3) - DZIM [R 08:00 AM - 10:00 AM]",
    "CSE209 (Sec 3) - DZIM [MW 08:30 AM - 10:00 AM]",
    "CSE209 (Sec 4) - DZIM [SR 11:50 AM - 01:20 PM]",
    "CSE209 (Sec 4) - DZIM [T 08:00 AM - 10:00 AM]",
    "CSE209 (Sec 5) - RDA [T 08:00 AM - 10:00 AM]",
    "CSE209 (Sec 5) - RDA [MW 03:10 PM - 04:40 PM]",
    "CSE209 (Sec 6) - SHK [R 11:50 AM - 01:20 PM]",
    "CSE209 (Sec 6) - SHK [S 11:50 AM - 01:20 PM]",
    "CSE209 (Sec 6) - SHK [S 08:00 AM - 10:00 AM]",
    "CSE209 (Sec 7) - SHK [MW 11:50 AM - 01:20 PM]",
    "CSE209 (Sec 7) - SHK [T 04:50 PM - 06:50 PM]",
    "CSE209 (Sec 8) - MKN [S 10:10 AM - 11:40 AM]",
    "CSE209 (Sec 8) - MKN [R 10:10 AM - 12:10 PM]",
    "CSE209 (Sec 8) - MKN [T 10:10 AM - 11:40 AM]",
    "CSE209 (Sec 9) - MKN [W 01:30 PM - 03:30 PM]",
    "CSE209 (Sec 9) - MKN [MW 10:10 AM - 11:40 AM]",
    "CSE209 (Sec 10) - SJA [S 04:50 PM - 06:20 PM]",
    "CSE209 (Sec 10) - SJA [R 10:10 AM - 12:10 PM]",
    "CSE209 (Sec 10) - SJA [T 04:50 PM - 06:20 PM]",
    "CSE209 (Sec 11) - DSMU [M 04:50 PM - 06:50 PM]",
    "CSE209 (Sec 11) - DSMU [MW 01:30 PM - 03:00 PM]",
    "CSE209 (Sec 12) - SJA [M 01:30 PM - 03:30 PM]",
    "CSE209 (Sec 12) - DMSA [TR 08:30 AM - 10:00 AM]",
    "CSE209 (Sec 13) - SGA [T 10:10 AM - 12:10 PM]",
    "CSE209 (Sec 13) - SGA [TR 04:50 PM - 06:20 PM]",
    "CSE209 (Sec 14) - TBA [ST 04:50 PM - 06:20 PM]",
    "CSE209 (Sec 14) - TBA [S 08:00 AM - 10:00 AM]",
    "CSE227 (Sec 1) - TTB [S 04:50 PM - 06:50 PM]",
    "CSE227 (Sec 1) - TTB [MW 08:30 AM - 10:00 AM]",
    "CSE246 (Sec 1) - TJ [MW 03:10 PM - 04:40 PM]",
    "CSE246 (Sec 1) - TJ [R 10:10 AM - 01:10 PM]",
    "CSE246 (Sec 2) - DAKP [S 10:10 AM - 01:10 PM]",
    "CSE246 (Sec 2) - DAKP [T 10:10 AM - 11:40 AM]",
    "CSE246 (Sec 2) - DAKP [R 10:10 AM - 11:40 AM]",
    "CSE246 (Sec 3) - DTBI [MW 11:50 AM - 01:20 PM]",
    "CSE246 (Sec 3) - DTBI [S 08:00 AM - 11:00 AM]",
    "CSE246 (Sec 4) - FHUQ [T 08:00 AM - 10:00 AM]",
    "CSE246 (Sec 4) - FHUQ [SR 08:30 AM - 10:00 AM]",
    "CSE246 (Sec 5) - AASR [SR 01:30 PM - 03:00 PM]",
    "CSE246 (Sec 5) - AASR [W 04:50 PM - 06:50 PM]",
    "CSE246 (Sec 6) - PC [SR 10:10 AM - 11:40 AM]",
    "CSE246 (Sec 6) - PC [R 08:00 AM - 10:00 AM]",
    "CSE246 (Sec 7) - PC [SR 04:50 PM - 06:20 PM]",
    "CSE246 (Sec 7) - PC [M 04:50 PM - 07:50 PM]",
    "CSE246 (Sec 8) - KMSK [SR 11:50 AM - 01:20 PM]",
    "CSE246 (Sec 8) - KMSK [W 04:50 PM - 07:50 PM]",
    "CSE246 (Sec 9) - MAMRD [T 08:00 AM - 11:00 AM]",
    "CSE246 (Sec 9) - MAMRD [SR 11:50 AM - 01:20 PM]",
    "CSE246 (Sec 10) - TTB [R 04:50 PM - 06:50 PM]",
    "CSE246 (Sec 10) - TTB [SR 08:30 AM - 10:00 AM]",
    "CSE246 (Sec 11) - DMZM [S 04:50 PM - 06:50 PM]",
    "CSE246 (Sec 11) - DMZM [S 01:30 PM - 03:00 PM]",
    "CSE246 (Sec 11) - DMZM [T 01:30 PM - 03:00 PM]",
    "CSE246 (Sec 12) - DHMAI [S 08:00 AM - 11:00 AM]",
    "CSE246 (Sec 12) - DHMAI [T 10:10 AM - 11:40 AM]",
    "CSE246 (Sec 12) - DHMAI [R 10:10 AM - 11:40 AM]",
    "CSE246 (Sec 13) - TBA [W 01:30 PM - 04:30 PM]",
    "CSE246 (Sec 13) - MMSY [MW 10:10 AM - 11:40 AM]",
    "CSE246 (Sec 14) - ARSA [MW 03:10 PM - 04:40 PM]",
    "CSE246 (Sec 14) - ARSA [W 04:50 PM - 07:50 PM]",
    "CSE251 (Sec 1) - SJ [M 10:10 AM - 12:10 PM]",
    "CSE251 (Sec 1) - SJ [ST 08:30 AM - 10:00 AM]",
    "CSE251 (Sec 2) - SJ [W 10:10 AM - 12:10 PM]",
    "CSE251 (Sec 2) - SJ [S 10:10 AM - 11:40 AM]",
    "CSE251 (Sec 2) - SJ [T 10:10 AM - 11:40 AM]",
    "CSE251 (Sec 3) - DZIM [R 01:30 PM - 03:30 PM]",
    "CSE251 (Sec 3) - DZIM [MW 11:50 AM - 01:20 PM]",
    "CSE251 (Sec 4) - RDA [W 10:10 AM - 12:10 PM]",
    "CSE251 (Sec 4) - RDA [R 01:30 PM - 03:00 PM]",
    "CSE251 (Sec 4) - RDA [S 01:30 PM - 03:00 PM]",
    "CSE251 (Sec 5) - SJA [T 08:00 AM - 10:00 AM]",
    "CSE251 (Sec 5) - SJA [SR 08:30 AM - 10:00 AM]",
    "CSE251 (Sec 6) - SJA [MW 04:50 PM - 06:20 PM]",
    "CSE251 (Sec 6) - SJA [W 01:30 PM - 03:30 PM]",
    "CSE251 (Sec 7) - KOUSHIK [W 10:10 AM - 12:10 PM]",
    "CSE251 (Sec 7) - KOUSHIK [ST 01:30 PM - 03:00 PM]",
    "CSE251 (Sec 8) - MHR [MW 11:50 AM - 01:20 PM]",
    "CSE251 (Sec 8) - MHR [M 08:00 AM - 10:00 AM]",
    "CSE251 (Sec 9) - DOF [M 04:50 PM - 06:50 PM]",
    "CSE251 (Sec 9) - DOF [MW 01:30 PM - 03:00 PM]",
    "CSE251 (Sec 10) - DOF [W 04:50 PM - 06:50 PM]",
    "CSE251 (Sec 10) - DOF [MW 03:10 PM - 04:40 PM]",
    "CSE251 (Sec 11) - PMSR [ST 01:30 PM - 03:00 PM]",
    "CSE251 (Sec 11) - PMSR [S 04:50 PM - 06:50 PM]",
    "CSE251 (Sec 12) - PMSR [ST 03:10 PM - 04:40 PM]",
    "CSE251 (Sec 12) - PMSR [T 04:50 PM - 06:50 PM]",
    "CSE251 (Sec 13) - SSULTANA [MW 01:30 PM - 03:00 PM]",
    "CSE251 (Sec 13) - SSULTANA [M 04:50 PM - 06:50 PM]",
    "CSE251 (Sec 14) - SSULTANA [W 04:50 PM - 06:50 PM]",
    "CSE251 (Sec 14) - SSULTANA [MW 03:10 PM - 04:40 PM]",
    "CSE302 (Sec 1) - DMRH [T 01:30 PM - 04:30 PM]",
    "CSE302 (Sec 1) - DMRH [ST 11:50 AM - 01:20 PM]",
    "CSE302 (Sec 2) - MKR [S 10:10 AM - 11:40 AM]",
    "CSE302 (Sec 2) - MKR [M 01:30 PM - 04:30 PM]",
    "CSE302 (Sec 2) - MKR [R 10:10 AM - 11:40 AM]",
    "CSE302 (Sec 3) - MRJ [R 10:10 AM - 01:10 PM]",
    "CSE302 (Sec 3) - MRJ [ST 10:10 AM - 11:40 AM]",
    "CSE302 (Sec 4) - MRJ [MW 04:50 PM - 06:20 PM]",
    "CSE302 (Sec 4) - MRJ [W 01:30 PM - 04:30 PM]",
    "CSE302 (Sec 5) - KRI [T 11:50 AM - 02:50 PM]",
    "CSE302 (Sec 5) - KRI [S 11:50 AM - 01:20 PM]",
    "CSE302 (Sec 5) - KRI [R 11:50 AM - 01:20 PM]",
    "CSE302 (Sec 6) - KRI [MW 04:50 PM - 06:20 PM]",
    "CSE302 (Sec 6) - KRI [S 08:00 AM - 11:00 AM]",
    "CSE302 (Sec 7) - NISHAT [R 01:30 PM - 04:30 PM]",
    "CSE302 (Sec 7) - NISHAT [ST 04:50 PM - 06:20 PM]",
    "CSE302 (Sec 8) - SKL [S 08:00 AM - 11:00 AM]",
    "CSE302 (Sec 8) - SKL [TR 08:30 AM - 10:00 AM]",
    "CSE302 (Sec 9) - SKL [ST 11:50 AM - 01:20 PM]",
    "CSE302 (Sec 9) - SKL [W 08:00 AM - 11:00 AM]",
    "CSE302 (Sec 10) - ANTU [TR 01:30 PM - 03:00 PM]",
    "CSE302 (Sec 10) - ANTU [W 10:10 AM - 01:10 PM]",
    "CSE302 (Sec 11) - ANTU [MW 04:50 PM - 06:20 PM]",
    "CSE302 (Sec 11) - ANTU [S 03:10 PM - 06:10 PM]",
    "CSE302 (Sec 12) - NISHAT [S 01:30 PM - 04:30 PM]",
    "CSE302 (Sec 12) - DMSHN [TR 01:30 PM - 03:00 PM]",
    "CSE302 (Sec 13) - DMSHN [TR 03:10 PM - 04:40 PM]",
    "CSE302 (Sec 13) - KRI [S 03:10 PM - 06:10 PM]",
    "CSE302 (Sec 14) - TBA [R 08:30 AM - 10:00 AM]",
    "CSE302 (Sec 14) - TBA [R 11:50 AM - 02:50 PM]",
    "CSE302 (Sec 14) - TBA [S 08:30 AM - 10:00 AM]",
    "CSE302 (Sec 15) - TBA [M 10:10 AM - 12:10 PM]",
    "CSE302 (Sec 15) - TBA [ST 04:50 PM - 06:20 PM]",
    "CSE302 (Sec 16) - SDNA [S 11:50 AM - 01:20 PM]",
    "CSE302 (Sec 16) - SDNA [M 08:00 AM - 10:00 AM]",
    "CSE302 (Sec 16) - SDNA [R 11:50 AM - 01:20 PM]",
    "CSE302 (Sec 17) - SDNA [T 04:50 PM - 07:50 PM]",
    "CSE302 (Sec 17) - SDNA [MW 11:50 AM - 01:20 PM]",
    "CSE303 (Sec 1) - DMIM [ST 01:30 PM - 03:00 PM]",
    "CSE303 (Sec 1) - DMIM [M 08:00 AM - 10:00 AM]",
    "CSE303 (Sec 2) - DMIM [W 08:00 AM - 10:00 AM]",
    "CSE303 (Sec 2) - DMIM [MW 01:30 PM - 03:00 PM]",
    "CSE303 (Sec 3) - DAHF [MW 11:50 AM - 01:20 PM]",
    "CSE303 (Sec 3) - DAHF [T 03:10 PM - 05:10 PM]",
    "CSE303 (Sec 4) - NAFIS [T 08:00 AM - 10:00 AM]",
    "CSE303 (Sec 4) - NAFIS [SR 08:30 AM - 10:00 AM]",
    "CSE303 (Sec 5) - MAMRD [ST 04:50 PM - 06:20 PM]",
    "CSE303 (Sec 5) - MAMRD [S 01:30 PM - 03:30 PM]",
    "CSE303 (Sec 6) - SAJID [S 01:30 PM - 03:30 PM]",
    "CSE303 (Sec 6) - SAJID [MW 08:30 AM - 10:00 AM]",
    "CSE303 (Sec 7) - DMIR [MW 10:10 AM - 11:40 AM]",
    "CSE303 (Sec 7) - TTB [S 11:50 AM - 01:50 PM]",
    "CSE303 (Sec 8) - TTB [T 11:50 AM - 01:50 PM]",
    "CSE303 (Sec 8) - DMIR [MW 11:50 AM - 01:20 PM]",
    "CSE303 (Sec 9) - TBA [MW 04:50 PM - 06:20 PM]",
    "CSE303 (Sec 9) - TBA [M 10:10 AM - 12:10 PM]",
    "CSE325 (Sec 1) - DSHR [ST 08:30 AM - 10:00 AM]",
    "CSE325 (Sec 1) - KRI [R 08:00 AM - 10:00 AM]",
    "CSE325 (Sec 2) - NISHAT [R 08:00 AM - 10:00 AM]",
    "CSE325 (Sec 2) - DSHR [MW 08:30 AM - 10:00 AM]",
    "CSE325 (Sec 3) - NYA [ST 10:10 AM - 11:40 AM]",
    "CSE325 (Sec 3) - MOON [T 03:10 PM - 05:10 PM]",
    "CSE325 (Sec 4) - KRI [T 04:50 PM - 06:50 PM]",
    "CSE325 (Sec 4) - KRI [MW 03:10 PM - 04:40 PM]",
    "CSE325 (Sec 5) - NISHAT [TR 10:10 AM - 11:40 AM]",
    "CSE325 (Sec 5) - NISHAT [R 04:50 PM - 06:50 PM]",
    "CSE325 (Sec 6) - MOON [R 11:50 AM - 01:50 PM]",
    "CSE325 (Sec 6) - MOON [SR 04:50 PM - 06:20 PM]",
    "CSE325 (Sec 7) - MOON [W 03:10 PM - 05:10 PM]",
    "CSE325 (Sec 7) - MOON [MW 11:50 AM - 01:20 PM]",
    "CSE325 (Sec 8) - AUR [S 01:30 PM - 03:30 PM]",
    "CSE325 (Sec 8) - AUR [R 01:30 PM - 03:00 PM]",
    "CSE325 (Sec 8) - AUR [T 01:30 PM - 03:00 PM]",
    "CSE325 (Sec 9) - AUR [S 04:50 PM - 06:50 PM]",
    "CSE325 (Sec 9) - AUR [MW 03:10 PM - 04:40 PM]",
    "CSE325 (Sec 10) - MYMA [ST 10:10 AM - 11:40 AM]",
    "CSE325 (Sec 10) - MYMA [S 04:50 PM - 06:50 PM]",
    "CSE325 (Sec 11) - PMTI [R 08:00 AM - 10:00 AM]",
    "CSE325 (Sec 11) - PMTI [TR 11:50 AM - 01:20 PM]",
    "CSE325 (Sec 12) - DHMAI [MW 10:10 AM - 11:40 AM]",
    "CSE325 (Sec 12) - DHMAI [M 01:30 PM - 03:30 PM]",
    "CSE325 (Sec 13) - TBA [S 03:10 PM - 04:40 PM]",
    "CSE325 (Sec 13) - TBA [M 10:10 AM - 12:10 PM]",
    "CSE325 (Sec 13) - TBA [R 03:10 PM - 04:40 PM]",
    "CSE345 (Sec 1) - ALI [S 10:10 AM - 12:10 PM]",
    "CSE345 (Sec 1) - ALI [MW 11:50 AM - 01:20 PM]",
    "CSE345 (Sec 2) - ALI [MW 03:10 PM - 04:40 PM]",
    "CSE345 (Sec 2) - ALI [R 10:10 AM - 12:10 PM]",
    "CSE345 (Sec 3) - DZIM [T 04:50 PM - 06:50 PM]",
    "CSE345 (Sec 3) - DZIM [MW 03:10 PM - 04:40 PM]",
    "CSE345 (Sec 4) - SHK [SR 03:10 PM - 04:40 PM]",
    "CSE345 (Sec 4) - SHK [R 04:50 PM - 06:50 PM]",
    "CSE345 (Sec 5) - MKN [M 01:30 PM - 03:30 PM]",
    "CSE345 (Sec 5) - MKN [S 01:30 PM - 03:00 PM]",
    "CSE345 (Sec 5) - MKN [T 01:30 PM - 03:00 PM]",
    "CSE345 (Sec 6) - KOUSHIK [T 10:10 AM - 12:10 PM]",
    "CSE345 (Sec 6) - KOUSHIK [SR 08:30 AM - 10:00 AM]",
    "CSE345 (Sec 7) - KOUSHIK [R 01:30 PM - 03:30 PM]",
    "CSE345 (Sec 7) - KOUSHIK [MW 01:30 PM - 03:00 PM]",
    "CSE345 (Sec 8) - TAA [SR 03:10 PM - 04:40 PM]",
    "CSE345 (Sec 8) - TBA [T 03:10 PM - 05:10 PM]",
    "CSE347 (Sec 1) - DHJ [T 08:00 AM - 10:00 AM]",
    "CSE347 (Sec 1) - DHJ [S 08:30 AM - 10:00 AM]",
    "CSE347 (Sec 1) - DHJ [R 08:30 AM - 10:00 AM]",
    "CSE347 (Sec 2) - DHJ [MW 11:50 AM - 01:20 PM]",
    "CSE347 (Sec 2) - DHJ [R 01:30 PM - 03:30 PM]",
    "CSE347 (Sec 3) - NTN [SR 10:10 AM - 11:40 AM]",
    "CSE347 (Sec 3) - NTN [M 01:30 PM - 03:30 PM]",
    "CSE347 (Sec 4) - NTN [M 10:10 AM - 11:40 AM]",
    "CSE347 (Sec 4) - NTN [T 08:00 AM - 10:00 AM]",
    "CSE347 (Sec 4) - NTN [W 10:10 AM - 11:40 AM]",
    "CSE347 (Sec 5) - ARMAN [M 10:10 AM - 12:10 PM]",
    "CSE347 (Sec 5) - ARMAN [MW 03:10 PM - 04:40 PM]",
    "CSE347 (Sec 6) - SABBIR [MW 08:30 AM - 10:00 AM]",
    "CSE347 (Sec 6) - SABBIR [R 01:30 PM - 03:30 PM]",
    "CSE347 (Sec 7) - TBA [R 10:10 AM - 12:10 PM]",
    "CSE347 (Sec 7) - TBA [SR 08:30 AM - 10:00 AM]",
    "CSE347 (Sec 8) - TBA [TR 04:50 PM - 06:20 PM]",
    "CSE347 (Sec 8) - TBA [W 10:10 AM - 12:10 PM]",
    "CSE347 (Sec 9) - TBA [W 10:10 AM - 12:10 PM]",
    "CSE347 (Sec 9) - TBA [S 10:10 AM - 11:40 AM]",
    "CSE347 (Sec 9) - TBA [R 10:10 AM - 11:40 AM]",
    "CSE350 (Sec 1) - KHALID [T 10:10 AM - 12:10 PM]",
    "CSE350 (Sec 1) - KHALID [S 11:50 AM - 01:20 PM]",
    "CSE350 (Sec 1) - KHALID [R 11:50 AM - 01:20 PM]",
    "CSE350 (Sec 2) - NAHID [MW 10:10 AM - 11:40 AM]",
    "CSE350 (Sec 2) - NAHID [S 04:50 PM - 06:50 PM]",
    "CSE350 (Sec 3) - TBA [T 01:30 PM - 03:30 PM]",
    "CSE350 (Sec 3) - TBA [TR 10:10 AM - 11:40 AM]",
    "CSE350 (Sec 4) - TBA [SR 04:50 PM - 06:20 PM]",
    "CSE350 (Sec 4) - TBA [W 08:00 AM - 10:00 AM]",
    "CSE350 (Sec 5) - TBA [R 08:30 AM - 10:00 AM]",
    "CSE350 (Sec 5) - TBA [S 08:30 AM - 10:00 AM]",
    "CSE350 (Sec 5) - TBA [S 10:10 AM - 12:10 PM]",
    "CSE360 (Sec 1) - NYA [ST 01:30 PM - 03:00 PM]",
    "CSE360 (Sec 2) - ATIQ [MW 04:50 PM - 06:20 PM]",
    "CSE360 (Sec 3) - SHK [MW 03:10 PM - 04:40 PM]",
    "CSE360 (Sec 4) - SDNA [SR 03:10 PM - 04:40 PM]",
    "CSE360 (Sec 5) - FZRN [SR 03:10 PM - 04:40 PM]",
    "CSE360 (Sec 6) - FZRN [MW 04:50 PM - 06:20 PM]",
    "CSE366 (Sec 1) - DTS [SR 08:30 AM - 10:00 AM]",
    "CSE366 (Sec 1) - DTS [T 08:00 AM - 10:00 AM]",
    "CSE366 (Sec 2) - DTS [R 10:10 AM - 12:10 PM]",
    "CSE366 (Sec 2) - DTS [MW 11:50 AM - 01:20 PM]",
    "CSE366 (Sec 3) - IMRAN [ST 10:10 AM - 11:40 AM]",
    "CSE366 (Sec 3) - IMRAN [R 08:00 AM - 10:00 AM]",
    "CSE366 (Sec 4) - IMRAN [S 08:00 AM - 10:00 AM]",
    "CSE366 (Sec 4) - IMRAN [ST 04:50 PM - 06:20 PM]",
    "CSE366 (Sec 5) - ARMAN [SR 03:10 PM - 04:40 PM]",
    "CSE366 (Sec 5) - ARMAN [T 04:50 PM - 06:50 PM]",
    "CSE366 (Sec 6) - MIR [S 01:30 PM - 03:30 PM]",
    "CSE366 (Sec 6) - MIR [TR 01:30 PM - 03:00 PM]",
    "CSE366 (Sec 7) - NAHID [TR 10:10 AM - 11:40 AM]",
    "CSE366 (Sec 7) - NAHID [S 10:10 AM - 12:10 PM]",
    "CSE366 (Sec 8) - NAHID [T 04:50 PM - 06:50 PM]",
    "CSE366 (Sec 8) - NAHID [SR 08:30 AM - 10:00 AM]",
    "CSE366 (Sec 9) - KMMU [SR 03:10 PM - 04:40 PM]",
    "CSE366 (Sec 9) - KMMU [R 04:50 PM - 06:50 PM]",
    "CSE400A (Sec 1) - TBA [A 10:10 AM - 11:40 AM]",
    "CSE400B (Sec 1) - TBA [A 10:10 AM - 11:40 AM]",
    "CSE400C (Sec 1) - TBA [A 10:10 AM - 11:40 AM]",
    "CSE405 (Sec 1) - MAR [R 08:00 AM - 10:00 AM]",
    "CSE405 (Sec 1) - MAR [ST 08:30 AM - 10:00 AM]",
    "CSE405 (Sec 2) - MAR [ST 11:50 AM - 01:20 PM]",
    "CSE405 (Sec 2) - MAR [M 01:30 PM - 03:30 PM]",
    "CSE405 (Sec 3) - MAR [S 01:30 PM - 03:30 PM]",
    "CSE405 (Sec 3) - MAR [MW 08:30 AM - 10:00 AM]",
    "CSE405 (Sec 4) - FHUQ [MW 08:30 AM - 10:00 AM]",
    "CSE405 (Sec 4) - FHUQ [R 10:10 AM - 12:10 PM]",
    "CSE405 (Sec 5) - FHUQ [M 10:10 AM - 12:10 PM]",
    "CSE405 (Sec 5) - FHUQ [S 11:50 AM - 01:20 PM]",
    "CSE405 (Sec 5) - FHUQ [T 11:50 AM - 01:20 PM]",
    "CSE405 (Sec 6) - KHALID [S 08:00 AM - 10:00 AM]",
    "CSE405 (Sec 6) - KHALID [MW 11:50 AM - 01:20 PM]",
    "CSE405 (Sec 7) - MAHCY [T 10:10 AM - 12:10 PM]",
    "CSE405 (Sec 7) - MAHCY [SR 10:10 AM - 11:40 AM]",
    "CSE405 (Sec 8) - MAHCY [MW 10:10 AM - 11:40 AM]",
    "CSE405 (Sec 8) - MAHCY [T 01:30 PM - 03:30 PM]",
    "CSE405 (Sec 9) - SAJEEB [ST 01:30 PM - 03:00 PM]",
    "CSE405 (Sec 9) - SAJEEB [S 04:50 PM - 06:50 PM]",
    "CSE405 (Sec 10) - SAJEEB [ST 03:10 PM - 04:40 PM]",
    "CSE405 (Sec 10) - SAJEEB [T 04:50 PM - 06:50 PM]",
    "CSE405 (Sec 11) - TBA [R 01:30 PM - 03:30 PM]",
    "CSE405 (Sec 11) - TBA [TR 11:50 AM - 01:20 PM]",
    "CSE406 (Sec 1) - DRUI [ST 01:30 PM - 03:00 PM]",
    "CSE406 (Sec 1) - DRUI [W 10:10 AM - 12:10 PM]",
    "CSE407 (Sec 1) - DSU [MW 10:10 AM - 11:40 AM]",
    "CSE407 (Sec 2) - DSU [ST 01:30 PM - 03:00 PM]",
    "CSE407 (Sec 3) - AMITM [MW 03:10 PM - 04:40 PM]",
    "CSE407 (Sec 4) - TBA [TR 04:50 PM - 06:20 PM]",
    "CSE407 (Sec 5) - TBA [MW 04:50 PM - 06:20 PM]",
    "CSE412 (Sec 1) - MMAHDI [T 04:50 PM - 06:50 PM]",
    "CSE412 (Sec 1) - MMAHDI [SR 03:10 PM - 04:40 PM]",
    "CSE412 (Sec 2) - MMAHDI [MW 03:10 PM - 04:40 PM]",
    "CSE412 (Sec 2) - MMAHDI [R 04:50 PM - 06:50 PM]",
    "CSE412 (Sec 3) - DHJ [T 01:30 PM - 03:30 PM]",
    "CSE412 (Sec 3) - DHJ [MW 08:30 AM - 10:00 AM]",
    "CSE412 (Sec 4) - NTN [SR 08:30 AM - 10:00 AM]",
    "CSE412 (Sec 4) - NTN [W 01:30 PM - 03:30 PM]",
    "CSE412 (Sec 5) - NTN [S 01:30 PM - 03:30 PM]",
    "CSE412 (Sec 5) - NTN [MW 08:30 AM - 10:00 AM]",
    "CSE412 (Sec 6) - SAJID [SR 08:30 AM - 10:00 AM]",
    "CSE412 (Sec 6) - SAJID [T 08:00 AM - 10:00 AM]",
    "CSE412 (Sec 7) - SAJID [R 10:10 AM - 12:10 PM]",
    "CSE412 (Sec 7) - SAJID [MW 11:50 AM - 01:20 PM]",
    "CSE420 (Sec 1) - TBA [SR 04:50 PM - 06:20 PM]",
    "CSE420 (Sec 1) - TBA [M 10:10 AM - 12:10 PM]",
    "CSE423 (Sec 1) - MMAHDI [T 10:10 AM - 12:10 PM]",
    "CSE423 (Sec 1) - MMAHDI [SR 11:50 AM - 01:20 PM]",
    "CSE428 (Sec 1) - TBA [S 10:10 AM - 11:40 AM]",
    "CSE428 (Sec 1) - TBA [R 10:10 AM - 12:10 PM]",
    "CSE428 (Sec 1) - TBA [R 10:10 AM - 11:40 AM]",
    "CSE430 (Sec 1) - MMAHDI [S 08:00 AM - 10:00 AM]",
    "CSE430 (Sec 1) - MMAHDI [MW 11:50 AM - 01:20 PM]",
    "CSE438 (Sec 1) - DAWR [ST 11:50 AM - 01:20 PM]",
    "CSE438 (Sec 1) - KMSK [M 01:30 PM - 03:30 PM]",
    "CSE438 (Sec 2) - MAMRD [R 08:00 AM - 10:00 AM]",
    "CSE438 (Sec 2) - DAWR [MW 11:50 AM - 01:20 PM]",
    "CSE438 (Sec 3) - DAWR [ST 01:30 PM - 03:00 PM]",
    "CSE438 (Sec 3) - KMSK [W 01:30 PM - 03:30 PM]",
    "CSE438 (Sec 4) - MRAR [R 04:50 PM - 06:50 PM]",
    "CSE438 (Sec 4) - MRAR [ST 04:50 PM - 06:20 PM]",
    "CSE438 (Sec 5) - SKL [MW 03:10 PM - 04:40 PM]",
    "CSE438 (Sec 5) - SKL [R 01:30 PM - 03:30 PM]",
    "CSE438 (Sec 6) - TTB [R 10:10 AM - 12:10 PM]",
    "CSE438 (Sec 6) - TTB [MW 04:50 PM - 06:20 PM]",
    "CSE445 (Sec 1) - MRAR [R 01:30 PM - 03:30 PM]",
    "CSE445 (Sec 1) - MRAR [MW 01:30 PM - 03:00 PM]",
    "CSE464 (Sec 1) - ANTU [TR 11:50 AM - 01:20 PM]",
    "CSE464 (Sec 1) - ANTU [S 10:10 AM - 12:10 PM]",
    "CSE475 (Sec 1) - DRUI [T 10:10 AM - 12:10 PM]",
    "CSE475 (Sec 1) - DRUI [S 10:10 AM - 11:40 AM]",
    "CSE475 (Sec 1) - DRUI [R 10:10 AM - 11:40 AM]",
    "CSE475 (Sec 2) - DRUI [MW 01:30 PM - 03:00 PM]",
    "CSE475 (Sec 2) - DRUI [R 01:30 PM - 03:30 PM]",
    "CSE475 (Sec 3) - MRAR [T 01:30 PM - 03:30 PM]",
    "CSE475 (Sec 3) - MRAR [ST 11:50 AM - 01:20 PM]",
    "CSE475 (Sec 4) - DTBI [ST 11:50 AM - 01:20 PM]",
    "CSE475 (Sec 4) - DTBI [R 10:10 AM - 12:10 PM]",
    "CSE475 (Sec 5) - DTBI [S 03:10 PM - 05:10 PM]",
    "CSE475 (Sec 5) - DTBI [MW 03:10 PM - 04:40 PM]",
    "CSE475 (Sec 6) - NAFIS [R 01:30 PM - 03:30 PM]",
    "CSE475 (Sec 6) - NAFIS [MW 11:50 AM - 01:20 PM]",
    "CSE475 (Sec 7) - SAJID [R 01:30 PM - 03:30 PM]",
    "CSE475 (Sec 7) - SAJID [ST 04:50 PM - 06:20 PM]",
    "CSE475 (Sec 8) - KMMU [SR 01:30 PM - 03:00 PM]",
    "CSE475 (Sec 8) - KMMU [S 04:50 PM - 06:50 PM]",
    "CSE475 (Sec 9) - SADDAMP T [SR 10:10 AM - 11:40 AM]",
    "CSE475 (Sec 9) - SADDAMP T [S 11:50 AM - 01:50 PM]",
    "CSE477 (Sec 1) - ATIQ [SR 03:10 PM - 04:40 PM]",
    "CSE477 (Sec 1) - ATIQ [T 04:50 PM - 06:50 PM]",
    "CSE477 (Sec 2) - AMITM [S 08:00 AM - 10:00 AM]",
    "CSE477 (Sec 2) - AMITM [S 11:50 AM - 01:20 PM]",
    "CSE477 (Sec 2) - AMITM [R 11:50 AM - 01:20 PM]",
    "CSE477 (Sec 3) - AMITM [MW 11:50 AM - 01:20 PM]",
    "CSE477 (Sec 3) - AMITM [S 04:50 PM - 06:50 PM]",
    "CSE477 (Sec 4) - SKL [M 08:00 AM - 10:00 AM]",
    "CSE477 (Sec 4) - SKL [MW 04:50 PM - 06:20 PM]",
    "CSE477 (Sec 5) - SADDAMP T [S 08:30 AM - 10:00 AM]",
    "CSE477 (Sec 5) - SADDAMP T [R 11:50 AM - 01:50 PM]",
    "CSE477 (Sec 5) - SADDAMP T [R 08:30 AM - 10:00 AM]",
    "CSE479 (Sec 1) - DSU [T 10:10 AM - 12:10 PM]",
    "CSE479 (Sec 1) - DSU [SR 10:10 AM - 11:40 AM]",
    "CSE479 (Sec 2) - ARMAN [TR 08:30 AM - 10:00 AM]",
    "CSE479 (Sec 2) - ARMAN [W 10:10 AM - 12:10 PM]",
    "CSE479 (Sec 3) - ARMAN [R 04:50 PM - 06:50 PM]",
    "CSE479 (Sec 3) - ARMAN [MW 04:50 PM - 06:20 PM]",
    "CSE479 (Sec 4) - NAHID [TR 01:30 PM - 03:00 PM]",
    "CSE479 (Sec 4) - NAHID [S 01:30 PM - 03:30 PM]",
    "CSE487 (Sec 1) - DMIM [MW 10:10 AM - 11:40 AM]",
    "CSE487 (Sec 2) - RDA [SR 08:30 AM - 10:00 AM]",
    "CSE487 (Sec 3) - RDA [TR 10:10 AM - 11:40 AM]",
    "CSE487 (Sec 4) - MYMA [SR 01:30 PM - 03:00 PM]",
    "CSE487 (Sec 5) - MYMA [MW 10:10 AM - 11:40 AM]",
    "CSE487 (Sec 6) - RAKIB [T 08:30 AM - 10:00 AM]",
    "CSE487 (Sec 6) - RAKIB [R 08:30 AM - 10:00 AM]",
    "CSE487 (Sec 7) - RAKIB [R 10:10 AM - 11:40 AM]",
    "CSE487 (Sec 7) - RAKIB [T 10:10 AM - 11:40 AM]",
    "CSE488 (Sec 1) - DMRH [ST 08:30 AM - 10:00 AM]",
    "CSE488 (Sec 1) - DMRH [S 01:30 PM - 03:30 PM]",
    "CSE488 (Sec 2) - TBA [T 10:10 AM - 12:10 PM]",
    "CSE488 (Sec 2) - TBA [S 10:10 AM - 11:40 AM]",
    "CSE488 (Sec 2) - TBA [R 10:10 AM - 11:40 AM]",
    "CSE489 (Sec 1) - MKR [MW 11:50 AM - 01:20 PM]",
    "CSE489 (Sec 1) - MKR [T 08:00 AM - 10:00 AM]",
    "CSE489 (Sec 2) - TBA [R 04:50 PM - 06:50 PM]",
    "CSE489 (Sec 2) - TBA [SR 03:10 PM - 04:40 PM]",
    "CSE495 (Sec 1) - DSHR [MW 10:10 AM - 11:40 AM]",
    "CSE495 (Sec 2) - DHJ [S 11:50 AM - 01:20 PM]",
    "CSE495 (Sec 2) - DHJ [T 11:50 AM - 01:20 PM]",
    "CSE495 (Sec 3) - SABBIR [TR 04:50 PM - 06:20 PM]",
    "CSE495 (Sec 4) - SABBIR [MW 11:50 AM - 01:20 PM]",
    "CSE495 (Sec 5) - PROMA [MW 08:30 AM - 10:00 AM]",
    "CSE495 (Sec 6) - PROMA [SR 01:30 PM - 03:00 PM]",
    "CSE495 (Sec 7) - DIPAYAN [MW 04:50 PM - 06:20 PM]",
    "CSE495 (Sec 8) - REZVI [MW 01:30 PM - 03:00 PM]",
    "CSE497 (Sec 1) - TBA [A 10:10 AM - 11:40 AM]",
    "CSE7104 (Sec 1) - NAFIS [MW 08:30 AM - 10:00 AM]",
    "CSE7104 (Sec 2) - NAFIS [ST 11:50 AM - 01:20 PM]",
    "ETE496A (Sec 1) - TBA [A 10:10 AM - 11:40 AM]",
    "ETE496B (Sec 1) - TBA [A 10:10 AM - 11:40 AM]",
    "ETE496C (Sec 1) - TBA [A 10:10 AM - 11:40 AM]",
    "ETE498 (Sec 1) - TBA [A 10:10 AM - 11:40 AM]",
    "ICE103 (Sec 1) - KMSK [MW 10:10 AM - 11:40 AM]",
    "ICE103 (Sec 1) - KMSK [S 01:30 PM - 04:30 PM]",
    "ICE103 (Sec 2) - AUR [W 04:50 PM - 07:50 PM]",
    "ICE103 (Sec 2) - AUR [ST 10:10 AM - 11:40 AM]",
    "ICE107 (Sec 1) - DAKP [W 10:10 AM - 12:10 PM]",
    "ICE107 (Sec 1) - DAKP [MW 01:30 PM - 03:00 PM]",
    "ICE107 (Sec 2) - AMITM [ST 03:10 PM - 04:40 PM]",
    "ICE107 (Sec 2) - AMITM [R 08:00 AM - 10:00 AM]",
    "ICE109 (Sec 1) - DSMU [W 04:50 PM - 06:50 PM]",
    "ICE109 (Sec 1) - DSMU [MW 03:10 PM - 04:40 PM]",
    "ICE204 (Sec 1) - ANTU [TR 04:50 PM - 06:20 PM]",
    "ICE207 (Sec 1) - MMLI [MW 03:10 PM - 04:40 PM]",
    "ICE207 (Sec 1) - MMLI [M 04:50 PM - 06:50 PM]",
    "ICE213 (Sec 1) - MHR [MW 10:10 AM - 11:40 AM]",
    "ICE213 (Sec 1) - MHR [W 08:00 AM - 10:00 AM]",
    "ICE216 (Sec 1) - IMRAN [MW 01:30 PM - 03:00 PM]",
    "ICE217 (Sec 1) - NISHAT [MW 04:50 PM - 06:20 PM]",
    "ICE217 (Sec 1) - NISHAT [T 08:00 AM - 10:00 AM]",
    "ICE245 (Sec 1) - DMZM [T 04:50 PM - 06:50 PM]",
    "ICE245 (Sec 1) - DMZM [ST 03:10 PM - 04:40 PM]",
    "ICE275 (Sec 1) - PMTI [TR 10:10 AM - 11:40 AM]",
    "ICE275 (Sec 1) - PMTI [T 08:00 AM - 10:00 AM]",
    "ICE302 (Sec 1) - KHALID [M 04:50 PM - 06:50 PM]",
    "ICE302 (Sec 1) - KHALID [SR 03:10 PM - 04:40 PM]",
    "ICE310 (Sec 1) - DMSA [T 10:10 AM - 11:40 AM]",
    "ICE310 (Sec 1) - DMSA [R 10:10 AM - 11:40 AM]",
    "ICE313 (Sec 1) - AUR [W 08:00 AM - 10:00 AM]",
    "ICE313 (Sec 1) - NYA [MW 10:10 AM - 11:40 AM]",
    "ICE322 (Sec 1) - KHALID [MW 03:10 PM - 04:40 PM]",
    "ICE322 (Sec 1) - KHALID [R 04:50 PM - 06:50 PM]",
    "ICE439 (Sec 1) - REZVI [MW 03:10 PM - 04:40 PM]",
    "ICE496A (Sec 1) - TBA [A 10:10 AM - 11:40 AM]",
    "ICE496B (Sec 1) - TBA [A 10:10 AM - 11:40 AM]",
    "ICE496C (Sec 1) - TBA [A 10:10 AM - 11:40 AM]",
    "ICE498 (Sec 1) - TBA [A 10:10 AM - 11:40 AM]",
    "CHE100 (Sec 1) - DTMA [MW 01:30 PM - 03:00 PM]",
    "CHE109 (Sec 1) - ZUH [W 04:50 PM - 06:50 PM]",
    "CHE109 (Sec 1) - ZUH [MW 10:10 AM - 11:40 AM]",
    "CHE109 (Sec 2) - ZUH [ST 03:10 PM - 04:40 PM]",
    "CHE109 (Sec 2) - ZUH [T 04:50 PM - 06:50 PM]",
    "CHE109 (Sec 3) - DNAK [ST 01:30 PM - 03:00 PM]",
    "CHE109 (Sec 3) - DNAK [T 08:00 AM - 10:00 AM]",
    "CHE109 (Sec 4) - DNAK [MW 10:10 AM - 11:40 AM]",
    "CHE109 (Sec 4) - DNAK [M 08:00 AM - 10:00 AM]",
    "CHE109 (Sec 5) - DNAK [S 08:00 AM - 10:00 AM]",
    "CHE109 (Sec 5) - DNAK [ST 10:10 AM - 11:40 AM]",
    "CHE109 (Sec 6) - DTMA [ST 10:10 AM - 11:40 AM]",
    "CHE109 (Sec 6) - DTMA [S 01:30 PM - 03:30 PM]",
    "CHE109 (Sec 7) - DTMA [W 10:10 AM - 12:10 PM]",
    "CHE109 (Sec 7) - DTMA [MW 08:30 AM - 10:00 AM]",
    "CHE109 (Sec 8) - MUKTA [S 01:30 PM - 03:00 PM]",
    "CHE109 (Sec 8) - MUKTA [T 10:10 AM - 12:10 PM]",
    "CHE109 (Sec 8) - MUKTA [T 01:30 PM - 03:00 PM]",
    "CHE109 (Sec 9) - MUKTA [MW 11:50 AM - 01:20 PM]",
    "CHE109 (Sec 9) - MUKTA [M 01:30 PM - 03:30 PM]",
    "CHE109 (Sec 10) - MUKTA [MW 08:30 AM - 10:00 AM]",
    "CHE109 (Sec 10) - MUKTA [S 10:10 AM - 12:10 PM]",
    "CHE109 (Sec 11) - TBA [T 01:30 PM - 03:30 PM]",
    "CHE109 (Sec 11) - TBA [ST 11:50 AM - 01:20 PM]",
    "CHE109 (Sec 12) - TBA [S 10:10 AM - 11:40 AM]",
    "CHE109 (Sec 12) - TBA [S 08:00 AM - 10:00 AM]",
    "CHE109 (Sec 12) - TBA [T 10:10 AM - 11:40 AM]",
    "CHE109 (Sec 13) - TBA [TR 11:50 AM - 01:20 PM]",
    "CHE109 (Sec 13) - TBA [R 01:30 PM - 03:30 PM]",
    "CHE109 (Sec 14) - TBA [T 01:30 PM - 03:30 PM]",
    "CHE109 (Sec 14) - TBA [T 10:10 AM - 11:40 AM]",
    "CHE109 (Sec 14) - TBA [R 10:10 AM - 11:40 AM]",
    "CHE109 (Sec 15) - TBA [TR 01:30 PM - 03:00 PM]",
    "CHE109 (Sec 15) - TBA [S 04:50 PM - 06:50 PM]",
    "CHE109 (Sec 16) - TBA [R 04:50 PM - 06:50 PM]",
    "CHE109 (Sec 16) - TBA [TR 08:30 AM - 10:00 AM]",
    "CHE109 (Sec 17) - TBA [TR 03:10 PM - 04:40 PM]",
    "CHE109 (Sec 17) - TBA [T 10:10 AM - 12:10 PM]",
    "CHE109 (Sec 18) - TBA [TR 01:30 PM - 03:00 PM]",
    "CHE109 (Sec 18) - TBA [R 10:10 AM - 12:10 PM]",
    "CHE109 (Sec 19) - TBA [S 08:00 AM - 10:00 AM]",
    "CHE109 (Sec 19) - TBA [TR 03:10 PM - 04:40 PM]",
    "CHE7107 (Sec 1) - TBA [MW 01:30 PM - 03:00 PM]",
    "CHE7107 (Sec 1) - DTMA [M 10:10 AM - 12:10 PM]",
    "CHE7107 (Sec 2) - ZUH [M 04:50 PM - 06:50 PM]",
    "CHE7107 (Sec 2) - ZUH [MW 03:10 PM - 04:40 PM]",
    "CS191 (Sec 1) - TBA [SR 10:10 AM - 11:40 AM]",
    "CS191 (Sec 1) - TBA [R 10:10 AM - 12:10 PM]",
    "CS191 (Sec 2) - TBA [W 08:00 AM - 10:00 AM]",
    "CS191 (Sec 2) - TBA [T 08:30 AM - 10:00 AM]",
    "CS191 (Sec 2) - TBA [R 08:30 AM - 10:00 AM]",
    "CS191 (Sec 3) - TBA [MW 04:50 PM - 06:20 PM]",
    "CS191 (Sec 3) - TBA [S 08:00 AM - 10:00 AM]",
    "CS217 (Sec 1) - TBA [MW 08:30 AM - 10:00 AM]",
    "CS217 (Sec 1) - TBA [M 01:30 PM - 03:30 PM]",
    "CS295 (Sec 1) - DPCS [R 01:30 PM - 03:30 PM]",
    "CS295 (Sec 1) - DPCS [ST 10:10 AM - 11:40 AM]",
    "CS295 (Sec 2) - MAIS [MW 04:50 PM - 06:20 PM]",
    "CS295 (Sec 2) - MAIS [W 08:00 AM - 10:00 AM]",
    "CS295 (Sec 3) - SDSS [S 08:00 AM - 10:00 AM]",
    "CS295 (Sec 3) - SDSS [S 01:30 PM - 03:00 PM]",
    "CS295 (Sec 3) - SDSS [R 01:30 PM - 03:00 PM]",
    "CS312 (Sec 1) - TBA [W 01:30 PM - 03:30 PM]",
    "CS312 (Sec 1) - TBA [MW 11:50 AM - 01:20 PM]",
    "CS397 (Sec 1) - SDSS [R 11:50 AM - 01:20 PM]",
    "CS397 (Sec 1) - SDSS [S 11:50 AM - 01:20 PM]",
    "CS397 (Sec 1) - SDSS [T 08:00 AM - 10:00 AM]",
    "CS397 (Sec 2) - SDSS [R 08:00 AM - 10:00 AM]",
    "CS397 (Sec 2) - SDSS [MW 04:50 PM - 06:20 PM]",
    "DSA101 (Sec 1) - FMAR [S 08:00 AM - 10:00 AM]",
    "DSA101 (Sec 1) - FMAR [S 11:50 AM - 01:20 PM]",
    "DSA101 (Sec 1) - FMAR [R 11:50 AM - 01:20 PM]",
    "DSA101 (Sec 2) - FMAR [MW 11:50 AM - 01:20 PM]",
    "DSA101 (Sec 2) - FMAR [R 08:00 AM - 10:00 AM]",
    "DSA303 (Sec 1) - MAIS [TR 10:10 AM - 11:40 AM]",
    "DSA303 (Sec 2) - SAJ [MW 10:10 AM - 11:40 AM]",
    "DSA305 (Sec 1) - DSR [MW 11:50 AM - 01:20 PM]",
    "MAT101 (Sec 1) - AP [MW 10:10 AM - 11:40 AM]",
    "MAT101 (Sec 2) - DFK [MW 01:30 PM - 03:00 PM]",
    "MAT101 (Sec 3) - TD [S 08:30 AM - 10:00 AM]",
    "MAT101 (Sec 3) - TD [R 08:30 AM - 10:00 AM]",
    "MAT101 (Sec 4) - TD [R 03:10 PM - 04:40 PM]",
    "MAT101 (Sec 4) - TD [T 03:10 PM - 04:40 PM]",
    "MAT101 (Sec 5) - SUMAIYA [TR 08:30 AM - 10:00 AM]",
    "MAT101 (Sec 6) - TBA [TR 08:30 AM - 10:00 AM]",
    "MAT101 (Sec 8) - TBA [S 03:10 PM - 04:40 PM]",
    "MAT101 (Sec 8) - TBA [R 03:10 PM - 04:40 PM]",
    "MAT101 (Sec 9) - TBA [ST 11:50 AM - 01:20 PM]",
    "MAT101 (Sec 10) - TBA [T 01:30 PM - 03:00 PM]",
    "MAT101 (Sec 10) - TBA [R 01:30 PM - 03:00 PM]",
    "MAT101 (Sec 11) - TBA [ST 08:30 AM - 10:00 AM]",
    "MAT101 (Sec 12) - TBA [S 10:10 AM - 11:40 AM]",
    "MAT101 (Sec 12) - TBA [R 10:10 AM - 11:40 AM]",
    "MAT101 (Sec 13) - TBA [R 10:10 AM - 11:40 AM]",
    "MAT101 (Sec 13) - TBA [S 10:10 AM - 11:40 AM]",
    "MAT101 (Sec 14) - TBA [MW 04:50 PM - 06:20 PM]",
    "MAT101 (Sec 15) - TBA [S 04:50 PM - 06:20 PM]",
    "MAT101 (Sec 15) - TBA [T 04:50 PM - 06:20 PM]",
    "MAT101 (Sec 16) - TBA [S 03:10 PM - 04:40 PM]",
    "MAT101 (Sec 16) - TBA [R 03:10 PM - 04:40 PM]",
    "MAT101 (Sec 17) - TBA [ST 08:30 AM - 10:00 AM]",
    "MAT101 (Sec 18) - TBA [MW 01:30 PM - 03:00 PM]",
    "MAT101 (Sec 19) - TBA [MW 04:50 PM - 06:20 PM]",
    "MAT102 (Sec 1) - SIS [MW 01:30 PM - 03:00 PM]",
    "MAT102 (Sec 2) - SIS [ST 03:10 PM - 04:40 PM]",
    "MAT102 (Sec 3) - BITU [MW 10:10 AM - 11:40 AM]",
    "MAT102 (Sec 4) - BITU [MW 04:50 PM - 06:20 PM]",
    "MAT102 (Sec 5) - TBA [S 03:10 PM - 04:40 PM]",
    "MAT102 (Sec 5) - TBA [R 03:10 PM - 04:40 PM]",
    "MAT102 (Sec 6) - TBA [T 04:50 PM - 06:20 PM]",
    "MAT102 (Sec 6) - TBA [S 04:50 PM - 06:20 PM]",
    "MAT102 (Sec 7) - TBA [MW 04:50 PM - 06:20 PM]",
    "MAT102 (Sec 8) - TBA [T 01:30 PM - 03:00 PM]",
    "MAT102 (Sec 8) - TBA [R 01:30 PM - 03:00 PM]",
    "MAT102 (Sec 9) - TBA [MW 01:30 PM - 03:00 PM]",
    "MAT102 (Sec 10) - TBA [MW 04:50 PM - 06:20 PM]",
    "MAT102 (Sec 11) - TBA [MW 08:30 AM - 10:00 AM]",
    "MAT102 (Sec 12) - TBA [MW 11:50 AM - 01:20 PM]",
    "MAT102 (Sec 13) - TBA [ST 08:30 AM - 10:00 AM]",
    "MAT102 (Sec 14) - TBA [ST 11:50 AM - 01:20 PM]",
    "MAT102 (Sec 15) - TBA [TR 10:10 AM - 11:40 AM]",
    "MAT102 (Sec 16) - TBA [TR 01:30 PM - 03:00 PM]",
    "MAT102 (Sec 17) - TBA [MW 08:30 AM - 10:00 AM]",
    "MAT102 (Sec 18) - TBA [MW 11:50 AM - 01:20 PM]",
    "MAT102 (Sec 19) - TBA [MW 01:30 PM - 03:00 PM]",
    "MAT102 (Sec 20) - TBA [MW 04:50 PM - 06:20 PM]",
    "MAT102 (Sec 21) - TBA [MW 04:50 PM - 06:20 PM]",
    "MAT104 (Sec 1) - APURBO [ST 03:10 PM - 04:40 PM]",
    "MAT104 (Sec 2) - TBA [MW 04:50 PM - 06:20 PM]",
    "MAT104 (Sec 3) - TBA [S 01:30 PM - 03:00 PM]",
    "MAT104 (Sec 3) - TBA [R 01:30 PM - 03:00 PM]",
    "MAT104 (Sec 4) - TBA [R 04:50 PM - 06:20 PM]",
    "MAT104 (Sec 4) - TBA [S 04:50 PM - 06:20 PM]",
    "MAT104 (Sec 5) - TBA [MW 04:50 PM - 06:20 PM]",
    "MAT104 (Sec 6) - TBA [MW 04:50 PM - 06:20 PM]",
    "MAT104 (Sec 7) - TBA [S 03:10 PM - 04:40 PM]",
    "MAT104 (Sec 7) - TBA [R 03:10 PM - 04:40 PM]",
    "MAT104 (Sec 8) - TBA [TR 11:50 AM - 01:20 PM]",
    "MAT104 (Sec 9) - TBA [TR 03:10 PM - 04:40 PM]",
    "MAT104 (Sec 10) - TBA [SR 01:30 PM - 03:00 PM]",
    "MAT104 (Sec 11) - TBA [SR 04:50 PM - 06:20 PM]",
    "MAT205 (Sec 1) - AKMN [MW 08:30 AM - 10:00 AM]",
    "MAT205 (Sec 2) - APURBO [MW 04:50 PM - 06:20 PM]",
    "MAT205 (Sec 3) - BITU [SR 01:30 PM - 03:00 PM]",
    "MAT205 (Sec 4) - TBA [SR 01:30 PM - 03:00 PM]",
    "MAT205 (Sec 5) - TBA [SR 04:50 PM - 06:20 PM]",
    "MAT205 (Sec 6) - TBA [ST 01:30 PM - 03:00 PM]",
    "MAT205 (Sec 7) - TBA [ST 04:50 PM - 06:20 PM]",
    "MAT205 (Sec 8) - TBA [SR 01:30 PM - 03:00 PM]",
    "MAT205 (Sec 9) - TBA [SR 04:50 PM - 06:20 PM]",
    "MAT205 (Sec 10) - TBA [TR 04:50 PM - 06:20 PM]",
    "MAT205 (Sec 11) - TBA [MW 01:30 PM - 03:00 PM]",
    "MAT205 (Sec 12) - TBA [MW 04:50 PM - 06:20 PM]",
    "MAT205 (Sec 13) - TBA [ST 08:30 AM - 10:00 AM]",
    "MAT205 (Sec 14) - TBA [ST 08:30 AM - 10:00 AM]",
    "MAT291 (Sec 1) - AKMN [MW 01:30 PM - 03:00 PM]",
    "MAT291 (Sec 2) - APURBO [ST 04:50 PM - 06:20 PM]",
    "MAT295 (Sec 1) - TBA [TR 08:30 AM - 10:00 AM]",
    "MAT295 (Sec 2) - TBA [ST 03:10 PM - 04:40 PM]",
    "MAT295 (Sec 3) - TBA [ST 04:50 PM - 06:20 PM]",
    "MAT397 (Sec 1) - TBA [T 01:30 PM - 03:30 PM]",
    "MAT397 (Sec 1) - TBA [TR 10:10 AM - 11:40 AM]",
    "MAT7101 (Sec 7) - TBA [R 04:50 PM - 06:20 PM]",
    "MAT7101 (Sec 7) - TBA [T 04:50 PM - 06:20 PM]",
    "MAT7101 (Sec 24) - TBA [MW 11:50 AM - 01:20 PM]",
    "MAT7101 (Sec 25) - TBA [S 08:30 AM - 10:00 AM]",
    "MAT7101 (Sec 25) - TBA [R 08:30 AM - 10:00 AM]",
    "MAT7101 (Sec 26) - TBA [MW 08:30 AM - 10:00 AM]",
    "MAT7101 (Sec 27) - TBA [TR 08:30 AM - 10:00 AM]",
    "MAT7101 (Sec 28) - TBA [TR 11:50 AM - 01:20 PM]",
    "MAT7102 (Sec 24) - TBA [SR 08:30 AM - 10:00 AM]",
    "MAT7102 (Sec 25) - TBA [SR 11:50 AM - 01:20 PM]",
    "MAT7102 (Sec 26) - TBA [MW 01:30 PM - 03:00 PM]",
    "MAT7108 (Sec 1) - SUMAIYA [MW 03:10 PM - 04:40 PM]",
    "MAT7108 (Sec 2) - SUMAIYA [ST 10:10 AM - 11:40 AM]",
    "MATH111 (Sec 1) - APURBO [SR 11:50 AM - 01:20 PM]",
    "MATH112 (Sec 1) - SUMAIYA [MW 04:50 PM - 06:20 PM]",
    "MATH114 (Sec 1) - AP [MW 01:30 PM - 03:00 PM]",
    "MATH115 (Sec 1) - TD [MW 04:50 PM - 06:20 PM]",
    "MATH116 (Sec 1) - TD [T 11:50 AM - 01:20 PM]",
    "MATH116 (Sec 1) - TD [R 11:50 AM - 01:20 PM]",
    "MATH212 (Sec 1) - AKMN [ST 08:30 AM - 10:00 AM]",
    "MATH212 (Sec 1) - AKMN [R 08:00 AM - 10:00 AM]",
    "MATH214 (Sec 1) - SIS [MW 10:10 AM - 11:40 AM]",
    "MATH314 (Sec 1) - BITU [TR 08:30 AM - 10:00 AM]",
    "MATH315 (Sec 1) - DFK [ST 10:10 AM - 11:40 AM]",
    "MATH411 (Sec 1) - AP [ST 01:30 PM - 03:00 PM]",
    "MATH411 (Sec 1) - APURBO [R 08:00 AM - 10:00 AM]",
    "MATH412 (Sec 1) - AKMN [TR 11:50 AM - 01:20 PM]",
    "MATH415 (Sec 1) - DFK [MW 10:10 AM - 11:40 AM]",
    "MATH416 (Sec 1) - TBA [TR 01:30 PM - 03:00 PM]",
    "MATH432 (Sec 1) - SIS [ST 11:50 AM - 01:20 PM]",
    "MATH478 (Sec 1) - MAIS [MW 01:30 PM - 03:00 PM]",
    "PHY100 (Sec 1) - AROY [MW 01:30 PM - 03:00 PM]",
    "PHY100 (Sec 2) - AF [ST 03:10 PM - 04:40 PM]",
    "PHY107 (Sec 1) - NAHMED [S 10:10 AM - 11:40 AM]",
    "PHY107 (Sec 1) - NAHMED [R 10:10 AM - 11:40 AM]",
    "PHY107 (Sec 1) - NAHMED [T 08:00 AM - 10:00 AM]",
    "PHY107 (Sec 2) - DSAE [W 10:10 AM - 12:10 PM]",
    "PHY107 (Sec 2) - DSAE [ST 08:30 AM - 10:00 AM]",
    "PHY108 (Sec 1) - NFJ [T 11:50 AM - 01:20 PM]",
    "PHY108 (Sec 1) - NFJ [R 11:50 AM - 01:20 PM]",
    "PHY108 (Sec 1) - NFJ [R 01:30 PM - 03:30 PM]",
    "PHY108 (Sec 2) - NFJ [S 08:00 AM - 10:00 AM]",
    "PHY108 (Sec 2) - NFJ [MW 08:30 AM - 10:00 AM]",
    "PHY109 (Sec 1) - MONGUR [R 08:00 AM - 10:00 AM]",
    "PHY109 (Sec 1) - GDM [ST 10:10 AM - 11:40 AM]",
    "PHY109 (Sec 2) - GDM [MW 11:50 AM - 01:20 PM]",
    "PHY109 (Sec 2) - MMHQ [S 01:30 PM - 03:30 PM]",
    "PHY109 (Sec 3) - GDM [ST 01:30 PM - 03:00 PM]",
    "PHY109 (Sec 3) - MONGUR [R 10:10 AM - 12:10 PM]",
    "PHY109 (Sec 4) - DSAE [T 01:30 PM - 03:00 PM]",
    "PHY109 (Sec 4) - DSAE [R 01:30 PM - 03:00 PM]",
    "PHY109 (Sec 4) - DSAE [M 10:10 AM - 12:10 PM]",
    "PHY109 (Sec 5) - MONGUR [M 01:30 PM - 03:30 PM]",
    "PHY109 (Sec 5) - MONGUR [ST 11:50 AM - 01:20 PM]",
    "PHY109 (Sec 6) - MONGUR [MW 08:30 AM - 10:00 AM]",
    "PHY109 (Sec 6) - MONGUR [T 01:30 PM - 03:30 PM]",
    "PHY109 (Sec 7) - MMHQ [W 01:30 PM - 03:30 PM]",
    "PHY109 (Sec 7) - MMHQ [ST 11:50 AM - 01:20 PM]",
    "PHY109 (Sec 8) - DMSS [MW 10:10 AM - 11:40 AM]",
    "PHY109 (Sec 8) - DMSS [T 01:30 PM - 03:30 PM]",
    "PHY109 (Sec 9) - NFJ [T 01:30 PM - 03:00 PM]",
    "PHY109 (Sec 9) - NFJ [M 10:10 AM - 12:10 PM]",
    "PHY109 (Sec 9) - NFJ [S 01:30 PM - 03:00 PM]",
    "PHY109 (Sec 10) - AROY [MW 08:30 AM - 10:00 AM]",
    "PHY109 (Sec 10) - AROY [S 08:00 AM - 10:00 AM]",
    "PHY109 (Sec 11) - AROY [S 10:10 AM - 12:10 PM]",
    "PHY109 (Sec 11) - AROY [TR 04:50 PM - 06:20 PM]",
    "PHY109 (Sec 12) - AF [R 04:50 PM - 06:50 PM]",
    "PHY109 (Sec 12) - AF [SR 01:30 PM - 03:00 PM]",
    "PHY109 (Sec 13) - AF [T 08:00 AM - 10:00 AM]",
    "PHY109 (Sec 13) - AF [MW 04:50 PM - 06:20 PM]",
    "PHY109 (Sec 14) - NAHMED [MW 04:50 PM - 06:20 PM]",
    "PHY109 (Sec 14) - NAHMED [W 10:10 AM - 12:10 PM]",
    "PHY109 (Sec 15) - NAHMED [R 08:00 AM - 10:00 AM]",
    "PHY109 (Sec 15) - NAHMED [MW 01:30 PM - 03:00 PM]",
    "PHY109 (Sec 16) - TBA [ST 01:30 PM - 03:00 PM]",
    "PHY109 (Sec 16) - DMSS [M 01:30 PM - 03:30 PM]",
    "PHY109 (Sec 17) - TBA [M 04:50 PM - 06:50 PM]",
    "PHY109 (Sec 17) - TBA [ST 04:50 PM - 06:20 PM]",
    "PHY109 (Sec 18) - TBA [MW 01:30 PM - 03:00 PM]",
    "PHY109 (Sec 18) - TBA [M 08:00 AM - 10:00 AM]",
    "PHY109 (Sec 19) - TBA [MW 04:50 PM - 06:20 PM]",
    "PHY109 (Sec 19) - TBA [W 08:00 AM - 10:00 AM]",
    "PHY109 (Sec 20) - TBA [R 01:30 PM - 03:30 PM]",
    "PHY109 (Sec 20) - TBA [MW 08:30 AM - 10:00 AM]",
    "PHY109 (Sec 21) - TBA [MW 10:10 AM - 11:40 AM]",
    "PHY109 (Sec 21) - TBA [R 04:50 PM - 06:50 PM]",
    "PHY208 (Sec 1) - TBA [W 08:00 AM - 10:00 AM]",
    "PHY208 (Sec 1) - TBA [MW 01:30 PM - 03:00 PM]",
    "PHY208 (Sec 2) - TBA [TR 08:30 AM - 10:00 AM]",
    "PHY208 (Sec 2) - TBA [R 10:10 AM - 12:10 PM]",
    "PHY209 (Sec 1) - DSAE [MW 01:30 PM - 03:00 PM]",
    "PHY209 (Sec 2) - MONGUR [ST 08:30 AM - 10:00 AM]",
    "PHY209 (Sec 3) - MMHQ [MW 08:30 AM - 10:00 AM]",
    "PHY209 (Sec 4) - MMHQ [TR 03:10 PM - 04:40 PM]",
    "PHY209 (Sec 5) - DMSS [ST 10:10 AM - 11:40 AM]",
    "PHY209 (Sec 6) - DMSS [SR 03:10 PM - 04:40 PM]",
    "PHY209 (Sec 7) - TBA [ST 01:30 PM - 03:00 PM]",
    "PHY209 (Sec 8) - TBA [ST 04:50 PM - 06:20 PM]",
    "PHY209 (Sec 9) - TBA [ST 01:30 PM - 03:00 PM]",
    "PHY209 (Sec 10) - TBA [ST 04:50 PM - 06:20 PM]",
    "PHY209 (Sec 11) - TBA [MW 11:50 AM - 01:20 PM]",
    "PHY209 (Sec 12) - TBA [MW 03:10 PM - 04:40 PM]",
    "PHY209 (Sec 13) - TBA [TR 01:30 PM - 03:00 PM]",
    "PHY209 (Sec 14) - TBA [TR 04:50 PM - 06:20 PM]",
    "PHY209 (Sec 15) - TBA [TR 04:50 PM - 06:20 PM]",
    "PHY7107 (Sec 1) - NAHMED [S 10:10 AM - 11:40 AM]",
    "PHY7107 (Sec 1) - NAHMED [R 10:10 AM - 11:40 AM]",
    "PHY7107 (Sec 1) - NAHMED [T 08:00 AM - 10:00 AM]",
    "PHY7107 (Sec 2) - DSAE [ST 08:30 AM - 10:00 AM]",
    "PHY7107 (Sec 2) - DSAE [W 10:10 AM - 12:10 PM]",
    "STA102 (Sec 1) - AAS [MW 08:30 AM - 10:00 AM]",
    "STA102 (Sec 2) - AAS [MW 01:30 PM - 03:00 PM]",
    "STA102 (Sec 3) - SAJ [ST 08:30 AM - 10:00 AM]",
    "STA102 (Sec 4) - SHH [S 10:10 AM - 11:40 AM]",
    "STA102 (Sec 4) - SHH [R 10:10 AM - 11:40 AM]",
    "STA102 (Sec 5) - SHH [MW 11:50 AM - 01:20 PM]",
    "STA102 (Sec 6) - FMAR [MW 08:30 AM - 10:00 AM]",
    "STA102 (Sec 7) - MAIS [SR 08:30 AM - 10:00 AM]",
    "STA102 (Sec 8) - TBA [R 10:10 AM - 11:40 AM]",
    "STA102 (Sec 8) - TBA [S 10:10 AM - 11:40 AM]",
    "STA102 (Sec 9) - TBA [MW 04:50 PM - 06:20 PM]",
    "STA102 (Sec 10) - TBA [MW 08:30 AM - 10:00 AM]",
    "STA102 (Sec 11) - TBA [MW 11:50 AM - 01:20 PM]",
    "STA102 (Sec 12) - TBA [ST 03:10 PM - 04:40 PM]",
    "STA102 (Sec 13) - TBA [ST 01:30 PM - 03:00 PM]",
    "STA102 (Sec 14) - TBA [ST 04:50 PM - 06:20 PM]",
    "STA102 (Sec 15) - TBA [ST 11:50 AM - 01:20 PM]",
    "STA102 (Sec 16) - TBA [MW 10:10 AM - 11:40 AM]",
    "STA102 (Sec 17) - TBA [MW 01:30 PM - 03:00 PM]",
    "STA191 (Sec 1) - MRA [ST 08:30 AM - 10:00 AM]",
    "STA191 (Sec 2) - MRA [MW 08:30 AM - 10:00 AM]",
    "STA191 (Sec 3) - DSR [SR 11:50 AM - 01:20 PM]",
    "STA208 (Sec 1) - AAS [MW 10:10 AM - 11:40 AM]",
    "STA208 (Sec 2) - SHH [MW 08:30 AM - 10:00 AM]",
    "STA208 (Sec 3) - SAJ [MW 11:50 AM - 01:20 PM]",
    "STA293 (Sec 1) - SHH [S 08:30 AM - 10:00 AM]",
    "STA293 (Sec 1) - SHH [R 08:30 AM - 10:00 AM]",
    "STA293 (Sec 2) - SAJ [SR 11:50 AM - 01:20 PM]",
    "STA395 (Sec 1) - MRA [MW 11:50 AM - 01:20 PM]",
    "STA395 (Sec 2) - AAS [ST 10:10 AM - 11:40 AM]",
    "STA395 (Sec 3) - AAS [S 01:30 PM - 03:00 PM]",
    "STA395 (Sec 3) - AAS [R 01:30 PM - 03:00 PM]",
    "STA7102 (Sec 1) - TBA [T 04:50 PM - 06:50 PM]",
    "STA7102 (Sec 1) - TBA [R 04:50 PM - 06:50 PM]",
    "STA7102 (Sec 2) - TBA [ST 11:50 AM - 01:20 PM]",
    "ENG_9512 (Sec 1) - ZOA [A 03:30 PM - 06:30 PM]",
    "ENG_9543 (Sec 1) - DMQ [W 05:30 PM - 08:30 PM]",
    "ENG_9545 (Sec 1) - DSH [S 05:30 PM - 08:30 PM]",
    "ENG_9557 (Sec 1) - ROUF [T 05:30 PM - 08:30 PM]",
    "ENG_9559 (Sec 1) - AJ [T 05:30 PM - 08:30 PM]",
    "ENG_9582 (Sec 1) - MMNK [M 05:30 PM - 08:30 PM]",
    "ENG099 (Sec 1) - ANISA [T 11:50 AM - 01:20 PM]",
    "ENG099 (Sec 1) - ANISA [R 11:50 AM - 01:20 PM]",
    "ENG099 (Sec 2) - JTR [MW 04:50 PM - 06:20 PM]",
    "ENG099 (Sec 3) - PDS [ST 03:10 PM - 04:40 PM]",
    "ENG099 (Sec 4) - HP [MW 08:30 AM - 10:00 AM]",
    "ENG099 (Sec 5) - SHAMMA [MW 04:50 PM - 06:20 PM]",
    "ENG145 (Sec 1) - ZOA [MW 01:30 PM - 03:00 PM]",
    "ENG145 (Sec 2) - TR [ST 03:10 PM - 04:40 PM]",
    "ENG145 (Sec 3) - MRJK [MW 10:10 AM - 11:40 AM]",
    "ENG192 (Sec 1) - ARSHAD [R 11:50 AM - 01:20 PM]",
    "ENG192 (Sec 1) - ARSHAD [T 11:50 AM - 01:20 PM]",
    "ENG192 (Sec 2) - SHAMMA [ST 03:10 PM - 04:40 PM]",
    "ENG205 (Sec 1) - SHKA [SR 08:30 AM - 10:00 AM]",
    "ENG205 (Sec 2) - HP [SR 04:50 PM - 06:20 PM]",
    "ENG207 (Sec 1) - NPS [TR 04:50 PM - 06:20 PM]",
    "ENG207 (Sec 2) - TSK [TR 10:10 AM - 11:40 AM]",
    "ENG208 (Sec 1) - FSPI [MW 10:10 AM - 11:40 AM]",
    "ENG208 (Sec 2) - MFR [R 03:10 PM - 04:40 PM]",
    "ENG208 (Sec 2) - MFR [T 03:10 PM - 04:40 PM]",
    "ENG208 (Sec 3) - NSNI [MW 08:30 AM - 10:00 AM]",
    "ENG209 (Sec 1) - SHKA [SR 03:10 PM - 04:40 PM]",
    "ENG209 (Sec 2) - NHAM [ST 08:30 AM - 10:00 AM]",
    "ENG209 (Sec 3) - NHAM [S 11:50 AM - 01:20 PM]",
    "ENG209 (Sec 3) - NHAM [T 11:50 AM - 01:20 PM]",
    "ENG211 (Sec 1) - AFA [TR 10:10 AM - 11:40 AM]",
    "ENG211 (Sec 2) - MARIA [ST 03:10 PM - 04:40 PM]",
    "ENG222 (Sec 1) - DBC [TR 08:30 AM - 10:00 AM]",
    "ENG222 (Sec 2) - DBC [R 11:50 AM - 01:20 PM]",
    "ENG222 (Sec 2) - DBC [T 11:50 AM - 01:20 PM]",
    "ENG230 (Sec 1) - SDA [ST 08:30 AM - 10:00 AM]",
    "ENG230 (Sec 2) - SHZ [TR 03:10 PM - 04:40 PM]",
    "ENG230 (Sec 3) - KTK [R 01:30 PM - 03:00 PM]",
    "ENG230 (Sec 3) - KTK [T 01:30 PM - 03:00 PM]",
    "ENG235 (Sec 1) - SOLIKA [SR 03:10 PM - 04:40 PM]",
    "ENG235 (Sec 1) - SOLIKA [SR 03:10 PM - 04:40 PM]",
    "ENG235 (Sec 1) - IJDT [R 08:30 AM - 10:00 AM]",
    "ENG235 (Sec 1) - IJDT [T 08:30 AM - 10:00 AM]",
    "ENG245 (Sec 1) - TBA [MW 01:30 PM - 03:00 PM]",
    "ENG245 (Sec 2) - AUHS [ST 03:10 PM - 04:40 PM]",
    "ENG245 (Sec 3) - ANISA [SR 10:10 AM - 11:40 AM]",
    "ENG255 (Sec 1) - TR [MW 03:10 PM - 04:40 PM]",
    "ENG255 (Sec 2) - SMH [SR 03:10 PM - 04:40 PM]",
    "ENG301 (Sec 2) - MARIA [TR 11:50 AM - 01:20 PM]",
    "ENG301 (Sec 2) - MARIA [TR 11:50 AM - 01:20 PM]",
    "ENG301 (Sec 3) - ARSHAD [SR 04:50 PM - 06:20 PM]",
    "ENG301 (Sec 3) - ARSHAD [SR 04:50 PM - 06:20 PM]",
    "ENG303 (Sec 1) - SFHQ [S 11:50 AM - 01:20 PM]",
    "ENG303 (Sec 1) - SFHQ [R 11:50 AM - 01:20 PM]",
    "ENG303 (Sec 1) - TSK [MW 11:50 AM - 01:20 PM]",
    "ENG303 (Sec 1) - SFHQ [S 11:50 AM - 01:20 PM]",
    "ENG303 (Sec 1) - SFHQ [R 11:50 AM - 01:20 PM]",
    "ENG306 (Sec 1) - SMAS [R 03:10 PM - 04:40 PM]",
    "ENG306 (Sec 1) - SMAS [T 03:10 PM - 04:40 PM]",
    "ENG306 (Sec 2) - NSNI [S 10:10 AM - 11:40 AM]",
    "ENG306 (Sec 2) - NSNI [T 10:10 AM - 11:40 AM]",
    "ENG310 (Sec 1) - KTK [ST 04:50 PM - 06:20 PM]",
    "ENG310 (Sec 2) - SMR [SR 01:30 PM - 03:00 PM]",
    "ENG310 (Sec 3) - SHZ [MW 01:30 PM - 03:00 PM]",
    "ENG313 (Sec 1) - SOLIKA [SR 08:30 AM - 10:00 AM]",
    "ENG313 (Sec 2) - RAYSA [R 11:50 AM - 01:20 PM]",
    "ENG313 (Sec 2) - RAYSA [S 11:50 AM - 01:20 PM]",
    "ENG315 (Sec 1) - DFA [TR 03:10 PM - 04:40 PM]",
    "ENG315 (Sec 2) - SMR [MW 03:10 PM - 04:40 PM]",
    "ENG315 (Sec 3) - SDA [MW 08:30 AM - 10:00 AM]",
    "ENG316 (Sec 1) - MTUR [TR 03:10 PM - 04:40 PM]",
    "ENG403 (Sec 1) - SNH [MW 10:10 AM - 11:40 AM]",
    "ENG403 (Sec 2) - TBA [S 01:30 PM - 03:00 PM]",
    "ENG403 (Sec 2) - TBA [R 01:30 PM - 03:00 PM]",
    "ENG410 (Sec 1) - DASA [MW 10:10 AM - 11:40 AM]",
    "ENG411 (Sec 1) - DMQ [ST 10:10 AM - 11:40 AM]",
    "ENG411 (Sec 2) - MFR [R 01:30 PM - 03:00 PM]",
    "ENG411 (Sec 2) - MFR [T 01:30 PM - 03:00 PM]",
    "ENG412 (Sec 1) - AJ [MW 01:30 PM - 03:00 PM]",
    "ENG412 (Sec 2) - ROUF [ST 03:10 PM - 04:40 PM]",
    "ENG422 (Sec 1) - DZ [MW 03:10 PM - 04:40 PM]",
    "ENG426 (Sec 1) - DFA [TR 11:50 AM - 01:20 PM]",
    "ENG426 (Sec 2) - SNH [T 11:50 AM - 01:20 PM]",
    "ENG426 (Sec 2) - SNH [R 11:50 AM - 01:20 PM]",
    "ENG438 (Sec 1) - AFA [MW 10:10 AM - 11:40 AM]",
    "ENG438 (Sec 2) - ARI [TR 03:10 PM - 04:40 PM]",
    "ENG451 (Sec 1) - ARA [R 08:30 AM - 10:00 AM]",
    "ENG451 (Sec 1) - ARA [T 08:30 AM - 10:00 AM]",
    "ENG7100 (Sec 1) - DSH [ST 01:30 PM - 03:00 PM]",
    "ENG7100 (Sec 2) - FA [MW 03:10 PM - 04:40 PM]",
    "ENG7100 (Sec 3) - DMQ [ST 11:50 AM - 01:20 PM]",
    "ENG7100 (Sec 4) - AJ [MW 11:50 AM - 01:20 PM]",
    "ENG7100 (Sec 5) - DASA [MW 11:50 AM - 01:20 PM]",
    "ENG7100 (Sec 6) - ZOA [TR 03:10 PM - 04:40 PM]",
    "ENG7100 (Sec 7) - MIJ [MW 01:30 PM - 03:00 PM]",
    "ENG7100 (Sec 8) - AFA [T 08:30 AM - 10:00 AM]",
    "ENG7100 (Sec 8) - AFA [R 08:30 AM - 10:00 AM]",
    "ENG7100 (Sec 9) - ARI [S 01:30 PM - 03:00 PM]",
    "ENG7100 (Sec 9) - ARI [T 01:30 PM - 03:00 PM]",
    "ENG7100 (Sec 10) - TR [S 01:30 PM - 03:00 PM]",
    "ENG7100 (Sec 10) - TR [R 01:30 PM - 03:00 PM]",
    "ENG7100 (Sec 11) - MRJK [T 08:30 AM - 10:00 AM]",
    "ENG7100 (Sec 11) - MRJK [S 08:30 AM - 10:00 AM]",
    "ENG7100 (Sec 12) - SMAS [MW 08:30 AM - 10:00 AM]",
    "ENG7100 (Sec 13) - SFHQ [MW 08:30 AM - 10:00 AM]",
    "ENG7100 (Sec 14) - SMR [MW 01:30 PM - 03:00 PM]",
    "ENG7100 (Sec 15) - NSNI [S 08:30 AM - 10:00 AM]",
    "ENG7100 (Sec 15) - NSNI [T 08:30 AM - 10:00 AM]",
    "ENG7100 (Sec 16) - KNF [R 08:30 AM - 10:00 AM]",
    "ENG7100 (Sec 16) - KNF [S 08:30 AM - 10:00 AM]",
    "ENG7100 (Sec 17) - KNF [T 11:50 AM - 01:20 PM]",
    "ENG7100 (Sec 17) - KNF [R 11:50 AM - 01:20 PM]",
    "ENG7100 (Sec 18) - SHKA [T 10:10 AM - 11:40 AM]",
    "ENG7100 (Sec 18) - SHKA [R 10:10 AM - 11:40 AM]",
    "ENG7100 (Sec 19) - TSK [SR 11:50 AM - 01:20 PM]",
    "ENG7100 (Sec 20) - SSNM [T 01:30 PM - 03:00 PM]",
    "ENG7100 (Sec 20) - SSNM [R 01:30 PM - 03:00 PM]",
    "ENG7100 (Sec 21) - KK [S 03:10 PM - 04:40 PM]",
    "ENG7100 (Sec 21) - KK [R 03:10 PM - 04:40 PM]",
    "ENG7100 (Sec 22) - SDA [R 10:10 AM - 11:40 AM]",
    "ENG7100 (Sec 22) - SDA [T 10:10 AM - 11:40 AM]",
    "ENG7100 (Sec 23) - SHZ [R 10:10 AM - 11:40 AM]",
    "ENG7100 (Sec 23) - SHZ [S 10:10 AM - 11:40 AM]",
    "ENG7100 (Sec 24) - ARA [MW 08:30 AM - 10:00 AM]",
    "ENG7100 (Sec 25) - RZO [M 10:10 AM - 11:40 AM]",
    "ENG7100 (Sec 25) - RZO [W 10:10 AM - 11:40 AM]",
    "ENG7100 (Sec 26) - NPS [ST 08:30 AM - 10:00 AM]",
    "ENG7100 (Sec 27) - IJDT [S 01:30 PM - 03:00 PM]",
    "ENG7100 (Sec 27) - IJDT [R 01:30 PM - 03:00 PM]",
    "ENG7100 (Sec 28) - SOLIKA [R 11:50 AM - 01:20 PM]",
    "ENG7100 (Sec 28) - SOLIKA [T 11:50 AM - 01:20 PM]",
    "ENG7100 (Sec 29) - MARIA [SR 08:30 AM - 10:00 AM]",
    "ENG7101 (Sec 1) - SHKA [MW 10:10 AM - 11:40 AM]",
    "ENG7101 (Sec 2) - ANISA [ST 08:30 AM - 10:00 AM]",
    "ENG7101 (Sec 3) - KTK [MW 08:30 AM - 10:00 AM]",
    "ENG7101 (Sec 4) - MARIA [MW 08:30 AM - 10:00 AM]",
    "ENG7101 (Sec 5) - AUHS [TR 04:50 PM - 06:20 PM]",
    "ENG7101 (Sec 6) - TBA [MW 04:50 PM - 06:20 PM]",
    "ENG7101 (Sec 7) - MUJIBULL AH [SR 11:50 AM - 01:20 PM]",
    "ENG7101 (Sec 8) - AUHS [MW 04:50 PM - 06:20 PM]",
    "ENG7101 (Sec 9) - AUHS [MW 03:10 PM - 04:40 PM]",
    "ENG7101 (Sec 10) - CMR [ST 01:30 PM - 03:00 PM]",
    "ENG7101 (Sec 11) - FAIZA [MW 08:30 AM - 10:00 AM]",
    "ENG7101 (Sec 12) - TBA [ST 03:10 PM - 04:40 PM]",
    "ENG7101 (Sec 13) - KTJS [ST 01:30 PM - 03:00 PM]",
    "ENG7101 (Sec 14) - MZRM [MW 11:50 AM - 01:20 PM]",
    "ENG7101 (Sec 15) - PDS [MW 04:50 PM - 06:20 PM]",
    "ENG7101 (Sec 16) - PDS [TR 11:50 AM - 01:20 PM]",
    "ENG7101 (Sec 17) - RAYSA [MW 08:30 AM - 10:00 AM]",
    "ENG7101 (Sec 18) - ARSHAD [MW 04:50 PM - 06:20 PM]",
    "ENG7101 (Sec 19) - QFY [SR 01:30 PM - 03:00 PM]",
    "ENG7101 (Sec 20) - BITHY [ST 08:30 AM - 10:00 AM]",
    "ENG7101 (Sec 21) - QFY [SR 03:10 PM - 04:40 PM]",
    "ENG7101 (Sec 22) - PARVEZ [ST 03:10 PM - 04:40 PM]",
    "ENG7101 (Sec 23) - MSAZ [TR 10:10 AM - 11:40 AM]",
    "ENG7101 (Sec 24) - WAHID [ST 11:50 AM - 01:20 PM]",
    "ENG7101 (Sec 25) - WAHID [ST 10:10 AM - 11:40 AM]",
    "ENG7101 (Sec 26) - RIYA [MW 08:30 AM - 10:00 AM]",
    "ENG7101 (Sec 27) - TBA [ST 04:50 PM - 06:20 PM]",
    "ENG7101 (Sec 28) - FAIZA [MW 10:10 AM - 11:40 AM]",
    "ENG7101 (Sec 29) - CMR [ST 11:50 AM - 01:20 PM]",
    "ENG7101 (Sec 30) - MJAN [ST 11:50 AM - 01:20 PM]",
    "ENG7101 (Sec 31) - RDNA [MW 08:30 AM - 10:00 AM]",
    "ENG7101 (Sec 32) - TMKN [ST 10:10 AM - 11:40 AM]",
    "ENG7101 (Sec 33) - TBA [S 04:50 PM - 06:20 PM]",
    "ENG7101 (Sec 33) - TBA [R 04:50 PM - 06:20 PM]",
    "ENG7101 (Sec 34) - SOLIKA [MW 01:30 PM - 03:00 PM]",
    "ENG7102 (Sec 1) - FSPI [ST 11:50 AM - 01:20 PM]",
    "ENG7102 (Sec 2) - FHI [MW 08:30 AM - 10:00 AM]",
    "ENG7102 (Sec 3) - DZ [MW 01:30 PM - 03:00 PM]",
    "ENG7102 (Sec 4) - TNVA [MW 04:50 PM - 06:20 PM]",
    "ENG7102 (Sec 5) - RAYSA [ST 08:30 AM - 10:00 AM]",
    "ENG7102 (Sec 6) - ANISA [MW 03:10 PM - 04:40 PM]",
    "ENG7102 (Sec 7) - YAF [ST 10:10 AM - 11:40 AM]",
    "ENG7102 (Sec 8) - BITHY [MW 08:30 AM - 10:00 AM]",
    "ENG7102 (Sec 9) - MUJIBULL AH [SR 10:10 AM - 11:40 AM]",
    "ENG7102 (Sec 10) - SMH [SR 10:10 AM - 11:40 AM]",
    "ENG7102 (Sec 11) - KTK [T 11:50 AM - 01:20 PM]",
    "ENG7102 (Sec 11) - KTK [R 11:50 AM - 01:20 PM]",
    "ENG7102 (Sec 12) - MEEM [ST 03:10 PM - 04:40 PM]",
    "ENG7102 (Sec 13) - NPS [S 01:30 PM - 03:00 PM]",
    "ENG7102 (Sec 13) - NPS [R 01:30 PM - 03:00 PM]",
    "ENG7102 (Sec 14) - TNVA [MW 03:10 PM - 04:40 PM]",
    "ENG7102 (Sec 15) - KTJS [ST 03:10 PM - 04:40 PM]",
    "ENG7102 (Sec 16) - TBA [TR 08:30 AM - 10:00 AM]",
    "ENG7102 (Sec 17) - MJAN [ST 10:10 AM - 11:40 AM]",
    "ENG7102 (Sec 18) - MZRM [MW 01:30 PM - 03:00 PM]",
    "ENG7102 (Sec 19) - JTR [SR 03:10 PM - 04:40 PM]",
    "ENG7102 (Sec 20) - HP [T 03:10 PM - 04:40 PM]",
    "ENG7102 (Sec 20) - HP [S 03:10 PM - 04:40 PM]",
    "ENG7102 (Sec 21) - SSNM [R 10:10 AM - 11:40 AM]",
    "ENG7102 (Sec 21) - SSNM [S 10:10 AM - 11:40 AM]",
    "ENG7102 (Sec 22) - SAMINA [MW 04:50 PM - 06:20 PM]",
    "ENG7102 (Sec 23) - SSNM [MW 10:10 AM - 11:40 AM]",
    "ENG7102 (Sec 24) - NPS [MW 08:30 AM - 10:00 AM]",
    "ENG7102 (Sec 25) - TBA [S 11:50 AM - 01:20 PM]",
    "ENG7102 (Sec 25) - TBA [R 11:50 AM - 01:20 PM]",
    "ENG7102 (Sec 26) - SDA [R 11:50 AM - 01:20 PM]",
    "ENG7102 (Sec 26) - SDA [S 11:50 AM - 01:20 PM]",
    "ENG7102 (Sec 27) - MTUR [R 04:50 PM - 06:20 PM]",
    "ENG7102 (Sec 27) - MTUR [T 04:50 PM - 06:20 PM]",
    "ENG7102 (Sec 28) - SYEDA [ST 11:50 AM - 01:20 PM]",
    "ENG7102 (Sec 29) - PDS [ST 04:50 PM - 06:20 PM]",
    "ENG7102 (Sec 30) - ADNAN [MW 10:10 AM - 11:40 AM]",
    "ENG7102 (Sec 31) - ADNAN [MW 08:30 AM - 10:00 AM]",
    "ENG7102 (Sec 32) - ZK [MW 08:30 AM - 10:00 AM]",
    "ENG7102 (Sec 33) - SPBS [MW 11:50 AM - 01:20 PM]",
    "ENG7102 (Sec 34) - ZK [MW 10:10 AM - 11:40 AM]",
    "ENG7102 (Sec 35) - PARVEZ [S 04:50 PM - 06:20 PM]",
    "ENG7102 (Sec 35) - PARVEZ [T 04:50 PM - 06:20 PM]",
    "ENG7102 (Sec 36) - NMK [MW 03:10 PM - 04:40 PM]",
    "ENG7102 (Sec 37) - YAF [ST 11:50 AM - 01:20 PM]",
    "ENG7102 (Sec 38) - RIYA [MW 10:10 AM - 11:40 AM]",
    "ENG7102 (Sec 39) - NMK [MW 04:50 PM - 06:20 PM]",
    "ENG7102 (Sec 40) - SYEDA [ST 01:30 PM - 03:00 PM]",
    "ENG7102 (Sec 41) - TMKN [ST 08:30 AM - 10:00 AM]",
    "ENG7102 (Sec 42) - FHI [MW 10:10 AM - 11:40 AM]",
    "ENG7102 (Sec 43) - MEEM [ST 04:50 PM - 06:20 PM]",
    "ENG7102 (Sec 45) - PL [TR 11:50 AM - 01:20 PM]",
    "ENG7102 (Sec 46) - PL [TR 03:10 PM - 04:40 PM]",
    "ENG7102 (Sec 47) - JF [MW 04:50 PM - 06:20 PM]",
    "ENG7102 (Sec 48) - JF [ST 04:50 PM - 06:20 PM]",
    "ENG7102 (Sec 49) - ZORORUL [ST 01:30 PM - 03:00 PM]",
    "ENG7102 (Sec 50) - ZORORUL [ST 03:10 PM - 04:40 PM]",
    "ENG7102 (Sec 51) - RDNA [MW 10:10 AM - 11:40 AM]",
    "ENG7102 (Sec 52) - SPBS [MW 01:30 PM - 03:00 PM]",
    "ENG7102 (Sec 53) - MSAZ [R 11:50 AM - 01:20 PM]",
    "ENG7102 (Sec 53) - MSAZ [T 11:50 AM - 01:20 PM]",
    "ENG7102 (Sec 54) - SAMINA [MW 03:10 PM - 04:40 PM]",
    "ENG7145 (Sec 1) - ZOA [MW 01:30 PM - 03:00 PM]",
    "ENG7145 (Sec 2) - TR [ST 03:10 PM - 04:40 PM]",
    "ENG7145 (Sec 3) - MRJK [MW 10:10 AM - 11:40 AM]",
    "ENG7154 (Sec 1) - KNF [T 10:10 AM - 11:40 AM]",
    "ENG7154 (Sec 1) - KNF [R 10:10 AM - 11:40 AM]",
    "ENG7154 (Sec 2) - SSNM [TR 08:30 AM - 10:00 AM]",
    "ENG7154 (Sec 3) - MRJK [S 11:50 AM - 01:20 PM]",
    "ENG7154 (Sec 3) - MRJK [R 11:50 AM - 01:20 PM]",
    "ENG7160 (Sec 1) - BITHY [R 11:50 AM - 01:20 PM]",
    "ENG7160 (Sec 1) - BITHY [S 11:50 AM - 01:20 PM]",
    "ENG7160 (Sec 2) - SMH [MW 08:30 AM - 10:00 AM]",
    "ENG7160 (Sec 3) - JTR [TR 11:50 AM - 01:20 PM]",
    "ENG7170 (Sec 1) - SHKA [SR 03:10 PM - 04:40 PM]",
    "ENG7170 (Sec 2) - NHAM [ST 08:30 AM - 10:00 AM]",
    "ENG7170 (Sec 3) - NHAM [S 11:50 AM - 01:20 PM]",
    "ENG7170 (Sec 3) - NHAM [T 11:50 AM - 01:20 PM]",
    "ENG7191 (Sec 1) - RZO [TR 08:30 AM - 10:00 AM]",
    "ENG7191 (Sec 2) - RZO [R 11:50 AM - 01:20 PM]",
    "ENG7191 (Sec 2) - RZO [S 11:50 AM - 01:20 PM]",
    "ENG7191 (Sec 3) - SHAMMA [TR 08:30 AM - 10:00 AM]",
    "ENG7192 (Sec 1) - ARSHAD [T 11:50 AM - 01:20 PM]",
    "ENG7192 (Sec 1) - ARSHAD [R 11:50 AM - 01:20 PM]",
    "ENG7192 (Sec 2) - SHAMMA [ST 03:10 PM - 04:40 PM]",
    "ENG7205 (Sec 1) - SHKA [SR 08:30 AM - 10:00 AM]",
    "ENG7205 (Sec 2) - HP [SR 04:50 PM - 06:20 PM]",
    "ENG7207 (Sec 1) - NPS [TR 04:50 PM - 06:20 PM]",
    "ENG7207 (Sec 2) - TSK [TR 10:10 AM - 11:40 AM]",
    "ENG7208 (Sec 1) - FSPI [MW 10:10 AM - 11:40 AM]",
    "ENG7208 (Sec 2) - MFR [T 03:10 PM - 04:40 PM]",
    "ENG7208 (Sec 2) - MFR [R 03:10 PM - 04:40 PM]",
    "ENG7208 (Sec 3) - NSNI [MW 08:30 AM - 10:00 AM]",
    "ENG7210 (Sec 1) - DSH [ST 11:50 AM - 01:20 PM]",
    "ENG7210 (Sec 2) - IJDT [M 08:30 AM - 10:00 AM]",
    "ENG7210 (Sec 2) - IJDT [W 08:30 AM - 10:00 AM]",
    "ENG7211 (Sec 1) - AFA [TR 10:10 AM - 11:40 AM]",
    "ENG7211 (Sec 2) - MARIA [ST 03:10 PM - 04:40 PM]",
    "ENG7216 (Sec 1) - DFA [TR 03:10 PM - 04:40 PM]",
    "ENG7216 (Sec 2) - SMR [MW 03:10 PM - 04:40 PM]",
    "ENG7216 (Sec 3) - SDA [MW 08:30 AM - 10:00 AM]",
    "ENG7222 (Sec 1) - DBC [TR 08:30 AM - 10:00 AM]",
    "ENG7222 (Sec 2) - DBC [T 11:50 AM - 01:20 PM]",
    "ENG7222 (Sec 2) - DBC [R 11:50 AM - 01:20 PM]",
    "ENG7230 (Sec 1) - SDA [ST 08:30 AM - 10:00 AM]",
    "ENG7230 (Sec 2) - SHZ [TR 03:10 PM - 04:40 PM]",
    "ENG7230 (Sec 3) - KTK [T 01:30 PM - 03:00 PM]",
    "ENG7230 (Sec 3) - KTK [R 01:30 PM - 03:00 PM]",
    "ENG7245 (Sec 1) - TBA [MW 01:30 PM - 03:00 PM]",
    "ENG7245 (Sec 2) - AUHS [ST 03:10 PM - 04:40 PM]",
    "ENG7245 (Sec 3) - ANISA [SR 10:10 AM - 11:40 AM]",
    "ENG7255 (Sec 1) - TR [MW 03:10 PM - 04:40 PM]",
    "ENG7255 (Sec 2) - SMH [SR 03:10 PM - 04:40 PM]",
    "ENG7299 (Sec 1) - SHZ [MW 11:50 AM - 01:20 PM]",
    "ENG7299 (Sec 2) - MARIA [TR 11:50 AM - 01:20 PM]",
    "ENG7299 (Sec 3) - ARSHAD [SR 04:50 PM - 06:20 PM]",
    "ENG7300 (Sec 1) - SMAS [R 03:10 PM - 04:40 PM]",
    "ENG7300 (Sec 1) - SMAS [T 03:10 PM - 04:40 PM]",
    "ENG7300 (Sec 2) - NSNI [S 10:10 AM - 11:40 AM]",
    "ENG7300 (Sec 2) - NSNI [T 10:10 AM - 11:40 AM]",
    "ENG7310 (Sec 1) - KTK [ST 04:50 PM - 06:20 PM]",
    "ENG7310 (Sec 2) - SMR [SR 01:30 PM - 03:00 PM]",
    "ENG7310 (Sec 3) - SHZ [MW 01:30 PM - 03:00 PM]",
    "ENG7311 (Sec 1) - TSK [MW 11:50 AM - 01:20 PM]",
    "ENG7311 (Sec 1) - SFHQ [S 11:50 AM - 01:20 PM]",
    "ENG7311 (Sec 1) - SFHQ [R 11:50 AM - 01:20 PM]",
    "ENG7313 (Sec 1) - SOLIKA [SR 08:30 AM - 10:00 AM]",
    "ENG7313 (Sec 2) - RAYSA [S 11:50 AM - 01:20 PM]",
    "ENG7313 (Sec 2) - RAYSA [R 11:50 AM - 01:20 PM]",
    "ENG7316 (Sec 1) - MTUR [TR 03:10 PM - 04:40 PM]",
    "ENG7319 (Sec 1) - TBA [S 04:50 PM - 06:20 PM]",
    "ENG7319 (Sec 1) - TBA [R 04:50 PM - 06:20 PM]",
    "ENG7320 (Sec 1) - SMR [R 03:10 PM - 04:40 PM]",
    "ENG7320 (Sec 1) - SMR [T 03:10 PM - 04:40 PM]",
    "ENG7321 (Sec 1) - FSPI [MW 11:50 AM - 01:20 PM]",
    "ENG7321 (Sec 2) - RAYSA [TR 10:10 AM - 11:40 AM]",
    "ENG7321 (Sec 3) - JTR [ST 04:50 PM - 06:20 PM]",
    "ENG7333 (Sec 1) - IJDT [T 08:30 AM - 10:00 AM]",
    "ENG7333 (Sec 1) - IJDT [R 08:30 AM - 10:00 AM]",
    "ENG7333 (Sec 1) - SOLIKA [SR 03:10 PM - 04:40 PM]",
    "ENG7338 (Sec 1) - AFA [MW 10:10 AM - 11:40 AM]",
    "ENG7338 (Sec 2) - ARI [TR 03:10 PM - 04:40 PM]",
    "ENG7356 (Sec 1) - MIJ [MW 11:50 AM - 01:20 PM]",
    "ENG7399 (Sec 1) - FA [TR 11:50 AM - 01:20 PM]",
    "ENG7399 (Sec 2) - SMAS [ST 08:30 AM - 10:00 AM]",
    "ENG7404 (Sec 1) - SNH [MW 10:10 AM - 11:40 AM]",
    "ENG7404 (Sec 2) - TBA [S 01:30 PM - 03:00 PM]",
    "ENG7404 (Sec 2) - TBA [R 01:30 PM - 03:00 PM]",
    "ENG7410 (Sec 1) - DASA [MW 10:10 AM - 11:40 AM]",
    "ENG7411 (Sec 1) - DMQ [ST 10:10 AM - 11:40 AM]",
    "ENG7411 (Sec 2) - MFR [T 01:30 PM - 03:00 PM]",
    "ENG7411 (Sec 2) - MFR [R 01:30 PM - 03:00 PM]",
    "ENG7412 (Sec 1) - AJ [MW 01:30 PM - 03:00 PM]",
    "ENG7412 (Sec 2) - ROUF [ST 03:10 PM - 04:40 PM]",
    "ENG7413 (Sec 1) - ZOA [TR 01:30 PM - 03:00 PM]",
    "ENG7413 (Sec 2) - SFHQ [ST 08:30 AM - 10:00 AM]",
    "ENG7419 (Sec 1) - ARA [T 10:10 AM - 11:40 AM]",
    "ENG7419 (Sec 1) - ARA [R 10:10 AM - 11:40 AM]",
    "ENG7422 (Sec 1) - DZ [MW 03:10 PM - 04:40 PM]",
    "ENG7426 (Sec 1) - DFA [TR 11:50 AM - 01:20 PM]",
    "ENG7426 (Sec 2) - SNH [R 11:50 AM - 01:20 PM]",
    "ENG7426 (Sec 2) - SNH [T 11:50 AM - 01:20 PM]",
    "ENG7433 (Sec 1) - MIJ [ST 11:50 AM - 01:20 PM]",
    "ENG7457 (Sec 1) - ARI [MW 01:30 PM - 03:00 PM]",
    "ENG7467 (Sec 1) - KK [T 01:30 PM - 03:00 PM]",
    "ENG7467 (Sec 1) - KK [R 01:30 PM - 03:00 PM]",
    "ENG9501 (Sec 1) - FA [W 05:30 PM - 08:30 PM]",
    "ENG9506 (Sec 1) - SNH [A 05:30 PM - 08:30 PM]",
    "ENG9508 (Sec 1) - DASA [S 05:30 PM - 08:30 PM]",
    "ENG9515 (Sec 1) - KK [T 05:30 PM - 08:30 PM]",
    "ENG9518 (Sec 1) - MIJ [F 09:30 AM - 12:30 PM]",
    "JPN7101 (Sec 1) - TBA [ST 10:10 AM - 11:40 AM]",
    "ECO502 (Sec 1) - DHN [A 03:00 PM - 06:00 PM]",
    "ECO532 (Sec 1) - DHN [F 10:00 AM - 01:00 PM]",
    "ECO550 (Sec 1) - IH [M 06:30 PM - 09:30 PM]",
    "ECO584 (Sec 1) - DEH [F 10:00 AM - 01:00 PM]",
    "ECO625 (Sec 1) - DEH [F 02:30 PM - 05:30 PM]",
    "ECO7101 (Sec 1) - MC [ST 11:50 AM - 01:20 PM]",
    "ECO7101 (Sec 2) - AKH [MW 03:10 PM - 04:40 PM]",
    "ECO7101 (Sec 3) - AKH [T 08:30 AM - 10:00 AM]",
    "ECO7101 (Sec 3) - AKH [R 08:30 AM - 10:00 AM]",
    "ECO7101 (Sec 4) - AMRH [ST 01:30 PM - 03:00 PM]",
    "ECO7101 (Sec 5) - UM [S 10:10 AM - 11:40 AM]",
    "ECO7101 (Sec 5) - UM [T 10:10 AM - 11:40 AM]",
    "ECO7101 (Sec 6) - MAAM [MW 10:10 AM - 11:40 AM]",
    "ECO7101 (Sec 7) - MASM [R 04:50 PM - 06:20 PM]",
    "ECO7101 (Sec 7) - MASM [S 04:50 PM - 06:20 PM]",
    "ECO7101 (Sec 8) - MAAM [MW 03:10 PM - 04:40 PM]",
    "ECO7101 (Sec 9) - TMNA [MW 03:10 PM - 04:40 PM]",
    "ECO7101 (Sec 10) - SADIA [T 08:30 AM - 10:00 AM]",
    "ECO7101 (Sec 10) - SADIA [S 08:30 AM - 10:00 AM]",
    "ECO7101 (Sec 11) - SADMAN [MW 11:50 AM - 01:20 PM]",
    "ECO7101 (Sec 12) - SANJANA [MW 03:10 PM - 04:40 PM]",
    "ECO7101 (Sec 13) - SANJANA [R 08:30 AM - 10:00 AM]",
    "ECO7101 (Sec 13) - SANJANA [T 08:30 AM - 10:00 AM]",
    "ECO7101 (Sec 14) - STO [SR 08:30 AM - 10:00 AM]",
    "ECO7101 (Sec 15) - NTM [SR 08:30 AM - 10:00 AM]",
    "ECO7101 (Sec 16) - STO [TR 03:10 PM - 04:40 PM]",
    "ECO7101 (Sec 17) - PPC [ST 03:10 PM - 04:40 PM]",
    "ECO7101 (Sec 18) - CYNTHIA [R 01:30 PM - 03:00 PM]",
    "ECO7101 (Sec 18) - CYNTHIA [T 01:30 PM - 03:00 PM]",
    "ECO7101 (Sec 19) - CYNTHIA [S 04:50 PM - 06:20 PM]",
    "ECO7101 (Sec 19) - CYNTHIA [T 04:50 PM - 06:20 PM]",
    "ECO7101 (Sec 20) - MAHRAB [SR 11:50 AM - 01:20 PM]",
    "ECO7101 (Sec 21) - MAHRAB [SR 01:30 PM - 03:00 PM]",
    "ECO7101 (Sec 22) - SHARIKA [R 08:30 AM - 10:00 AM]",
    "ECO7101 (Sec 22) - SHARIKA [T 08:30 AM - 10:00 AM]",
    "ECO7101 (Sec 23) - SHARIKA [T 10:10 AM - 11:40 AM]",
    "ECO7101 (Sec 23) - SHARIKA [R 10:10 AM - 11:40 AM]",
    "ECO7101 (Sec 24) - SADIA [MW 03:10 PM - 04:40 PM]",
    "ECO7101 (Sec 25) - NTM [TR 03:10 PM - 04:40 PM]",
    "ECO7101 (Sec 26) - TBA [T 08:30 AM - 10:00 AM]",
    "ECO7101 (Sec 26) - TBA [R 08:30 AM - 10:00 AM]",
    "ECO7101 (Sec 27) - TBA [SR 03:10 PM - 04:40 PM]",
    "ECO7101 (Sec 28) - TBA [TR 04:50 PM - 06:20 PM]",
    "ECO7101 (Sec 29) - TBA [SR 03:10 PM - 04:40 PM]",
    "ECO7101 (Sec 30) - TAUSIF [TR 04:50 PM - 06:20 PM]",
    "ECO7101 (Sec 31) - TBA [SR 03:10 PM - 04:40 PM]",
    "ECO7102 (Sec 1) - GQH [MW 03:10 PM - 04:40 PM]",
    "ECO7102 (Sec 2) - MSNR [SR 04:50 PM - 06:20 PM]",
    "ECO7102 (Sec 3) - IMSR [ST 01:30 PM - 03:00 PM]",
    "ECO7102 (Sec 4) - SADMAN [MW 03:10 PM - 04:40 PM]",
    "ECO7102 (Sec 5) - SADMAN [S 01:30 PM - 03:00 PM]",
    "ECO7102 (Sec 5) - SADMAN [R 01:30 PM - 03:00 PM]",
    "ECO7102 (Sec 6) - MSNR [MW 08:30 AM - 10:00 AM]",
    "ECO7102 (Sec 7) - ABONTI [MW 08:30 AM - 10:00 AM]",
    "ECO7102 (Sec 8) - ABONTI [T 01:30 PM - 03:00 PM]",
    "ECO7102 (Sec 8) - ABONTI [R 01:30 PM - 03:00 PM]",
    "ECO7102 (Sec 9) - TBA [TR 04:50 PM - 06:20 PM]",
    "ECO7102 (Sec 10) - TBA [R 10:10 AM - 11:40 AM]",
    "ECO7102 (Sec 10) - TBA [S 10:10 AM - 11:40 AM]",
    "ECO7104 (Sec 1) - ERP [MW 08:30 AM - 10:00 AM]",
    "ECO7104 (Sec 2) - STO [MW 04:50 PM - 06:20 PM]",
    "ECO7104 (Sec 3) - KMM [MW 08:30 AM - 10:00 AM]",
    "ECO7104 (Sec 4) - KMM [S 03:10 PM - 04:40 PM]",
    "ECO7104 (Sec 4) - KMM [T 03:10 PM - 04:40 PM]",
    "ECO7104 (Sec 5) - MASM [T 03:10 PM - 04:40 PM]",
    "ECO7104 (Sec 5) - MASM [R 03:10 PM - 04:40 PM]",
    "ECO7104 (Sec 6) - TMNA [MW 10:10 AM - 11:40 AM]",
    "ECO7104 (Sec 7) - SEH [MW 01:30 PM - 03:00 PM]",
    "ECO7104 (Sec 8) - SANJANA [MW 08:30 AM - 10:00 AM]",
    "ECO7104 (Sec 9) - TMNA [R 03:10 PM - 04:40 PM]",
    "ECO7104 (Sec 9) - TMNA [T 03:10 PM - 04:40 PM]",
    "ECO7104 (Sec 10) - PPC [R 04:50 PM - 06:20 PM]",
    "ECO7104 (Sec 10) - PPC [S 04:50 PM - 06:20 PM]",
    "ECO7104 (Sec 11) - PAG [MW 11:50 AM - 01:20 PM]",
    "ECO7107 (Sec 1) - SMK [MW 10:10 AM - 11:40 AM]",
    "ECO7107 (Sec 2) - SMK [MW 11:50 AM - 01:20 PM]",
    "ECO7200 (Sec 1) - SEH [S 03:10 PM - 04:40 PM]",
    "ECO7200 (Sec 1) - SEH [T 03:10 PM - 04:40 PM]",
    "ECO7200 (Sec 2) - PAG [MW 03:10 PM - 04:40 PM]",
    "ECO7204 (Sec 1) - ERP [MW 01:30 PM - 03:00 PM]",
    "ECO7204 (Sec 2) - ERP [T 04:50 PM - 06:20 PM]",
    "ECO7204 (Sec 2) - ERP [R 04:50 PM - 06:20 PM]",
    "ECO7204 (Sec 3) - SEH [MW 10:10 AM - 11:40 AM]",
    "ECO7204 (Sec 4) - AFD [MW 03:10 PM - 04:40 PM]",
    "ECO7204 (Sec 5) - PAG [T 03:10 PM - 04:40 PM]",
    "ECO7204 (Sec 5) - PAG [S 03:10 PM - 04:40 PM]",
    "ECO7204 (Sec 6) - GQH [T 08:30 AM - 10:00 AM]",
    "ECO7204 (Sec 6) - GQH [S 08:30 AM - 10:00 AM]",
    "ECO7204 (Sec 7) - SEH [T 08:30 AM - 10:00 AM]",
    "ECO7204 (Sec 7) - SEH [R 08:30 AM - 10:00 AM]",
    "ECO7204 (Sec 8) - SYJ [T 03:10 PM - 04:40 PM]",
    "ECO7204 (Sec 8) - SYJ [S 03:10 PM - 04:40 PM]",
    "ECO7204 (Sec 9) - AFD [T 01:30 PM - 03:00 PM]",
    "ECO7204 (Sec 9) - AFD [R 01:30 PM - 03:00 PM]",
    "ECO7204 (Sec 10) - PAG [T 04:50 PM - 06:20 PM]",
    "ECO7204 (Sec 10) - PAG [R 04:50 PM - 06:20 PM]",
    "ECO7260 (Sec 1) - ERP [T 01:30 PM - 03:00 PM]",
    "ECO7260 (Sec 1) - ERP [R 01:30 PM - 03:00 PM]",
    "ECO7301 (Sec 1) - IH [MW 01:30 PM - 03:00 PM]",
    "ECO7301 (Sec 2) - UM [S 01:30 PM - 03:00 PM]",
    "ECO7301 (Sec 2) - UM [R 01:30 PM - 03:00 PM]",
    "ECO7302 (Sec 1) - AKH [MW 11:50 AM - 01:20 PM]",
    "ECO7302 (Sec 2) - SYJ [ST 10:10 AM - 11:40 AM]",
    "ECO7304 (Sec 1) - IH [ST 01:30 PM - 03:00 PM]",
    "ECO7310 (Sec 1) - PKA [ST 03:10 PM - 04:40 PM]",
    "ECO7312 (Sec 1) - KMM [S 08:30 AM - 10:00 AM]",
    "ECO7312 (Sec 1) - KMM [T 08:30 AM - 10:00 AM]",
    "ECO7314 (Sec 1) - AKH [T 11:50 AM - 01:20 PM]",
    "ECO7314 (Sec 1) - AKH [S 11:50 AM - 01:20 PM]",
    "ECO7315 (Sec 1) - AFD [MW 11:50 AM - 01:20 PM]",
    "ECO7328 (Sec 1) - IMSR [ST 10:10 AM - 11:40 AM]",
    "ECO7349 (Sec 1) - SSM [ST 03:10 PM - 04:40 PM]",
    "ECO7353 (Sec 1) - PKA [MW 03:10 PM - 04:40 PM]",
    "ECO7354 (Sec 1) - BAM [MW 10:10 AM - 11:40 AM]",
    "ECO7360 (Sec 1) - PPC [MW 03:10 PM - 04:40 PM]",
    "ECO7375 (Sec 1) - DMMIS [MW 04:50 PM - 06:20 PM]",
    "ECO7443 (Sec 1) - HIA [A 09:00 AM - 12:00 PM]",
    "ECO7449 (Sec 1) - BKN [MW 04:50 PM - 06:20 PM]",
    "ECO7450 (Sec 1) - AMRH [ST 10:10 AM - 11:40 AM]",
    "ECO7453 (Sec 1) - MC [MW 10:10 AM - 11:40 AM]",
    "ECO7465 (Sec 1) - DHN [ST 04:50 PM - 06:20 PM]",
    "ECO7467 (Sec 1) - MC [ST 01:30 PM - 03:00 PM]",
    "ECO7467 (Sec 2) - MC [MW 01:30 PM - 03:00 PM]",
    "ECO7475 (Sec 1) - ASHIK [A 03:00 PM - 06:00 PM]",
    "ECO7477 (Sec 1) - BKN [MW 03:10 PM - 04:40 PM]",
    "ECO7480 (Sec 1) - BAM [MW 01:30 PM - 03:00 PM]",
    "ECO7484 (Sec 1) - DEH [F 10:00 AM - 01:00 PM]",
    "ECO7486 (Sec 1) - PKA [ST 01:30 PM - 03:00 PM]",
    "ECO7487 (Sec 1) - DEH [F 02:30 PM - 05:30 PM]",
    "ECO7490 (Sec 1) - BAM [ST 11:50 AM - 01:20 PM]",
    "ECO7492 (Sec 1) - PKA [MW 11:50 AM - 01:20 PM]",
    "EDC101 (Sec 1) - MASM [MW 04:50 PM - 06:20 PM]",
    "EDC101 (Sec 2) - SADMAN [T 04:50 PM - 06:20 PM]",
    "EDC101 (Sec 2) - SADMAN [R 04:50 PM - 06:20 PM]",
    "GEN7226 (Sec 1) - TMD [MW 11:50 AM - 01:20 PM]",
    "GEN7226 (Sec 2) - TMD [MW 01:30 PM - 03:00 PM]",
    "GEN7226 (Sec 3) - ALIM [SR 03:10 PM - 04:40 PM]",
    "GEN7226 (Sec 4) - TAHSAN [S 10:10 AM - 11:40 AM]",
    "GEN7226 (Sec 4) - TAHSAN [R 10:10 AM - 11:40 AM]",
    "GEN7226 (Sec 5) - MSHIKDAR [R 11:50 AM - 01:20 PM]",
    "GEN7226 (Sec 5) - MSHIKDAR [T 11:50 AM - 01:20 PM]",
    "GEN7226 (Sec 6) - TAHSAN [S 11:50 AM - 01:20 PM]",
    "GEN7226 (Sec 6) - TAHSAN [R 11:50 AM - 01:20 PM]",
    "GEN7226 (Sec 7) - DABP [ST 08:30 AM - 10:00 AM]",
    "GEN7226 (Sec 8) - NHAM [ST 10:10 AM - 11:40 AM]",
    "GEN7226 (Sec 9) - DABP [ST 10:10 AM - 11:40 AM]",
    "GEN7226 (Sec 10) - ALIM [SR 04:50 PM - 06:20 PM]",
    "GEN7226 (Sec 11) - MAAHC [R 10:10 AM - 11:40 AM]",
    "GEN7226 (Sec 11) - MAAHC [T 10:10 AM - 11:40 AM]",
    "GEN7226 (Sec 12) - MAZB [ST 08:30 AM - 10:00 AM]",
    "GEN7226 (Sec 13) - MAZB [ST 11:50 AM - 01:20 PM]",
    "GEN7226 (Sec 14) - NAB [S 03:10 PM - 04:40 PM]",
    "GEN7226 (Sec 14) - NAB [R 03:10 PM - 04:40 PM]",
    "GEN7226 (Sec 15) - MAAHC [T 11:50 AM - 01:20 PM]",
    "GEN7226 (Sec 15) - MAAHC [R 11:50 AM - 01:20 PM]",
    "GEN7226 (Sec 16) - MZHI [MW 03:10 PM - 04:40 PM]",
    "GEN7226 (Sec 17) - DKLE [MW 08:30 AM - 10:00 AM]",
    "GEN7226 (Sec 18) - DKLE [MW 10:10 AM - 11:40 AM]",
    "GEN7226 (Sec 19) - MSHIKDAR [R 10:10 AM - 11:40 AM]",
    "GEN7226 (Sec 19) - MSHIKDAR [T 10:10 AM - 11:40 AM]",
    "GEN7226 (Sec 20) - MZHI [MW 04:50 PM - 06:20 PM]",
    "GEN7226 (Sec 21) - TBA [S 04:50 PM - 06:20 PM]",
    "GEN7226 (Sec 21) - TBA [R 04:50 PM - 06:20 PM]",
    "GEN7226 (Sec 22) - TAA [ST 10:10 AM - 11:40 AM]",
    "GEN7226 (Sec 23) - TAA [ST 01:30 PM - 03:00 PM]",
    "GEN7226 (Sec 24) - NAB [MW 08:30 AM - 10:00 AM]",
    "GEN7226 (Sec 25) - DMEJ [MW 11:50 AM - 01:20 PM]",
    "GEN7226 (Sec 26) - DMEJ [MW 01:30 PM - 03:00 PM]",
    "GEN7226 (Sec 27) - NAB [MW 10:10 AM - 11:40 AM]",
    "GEN7226 (Sec 28) - TBA [S 04:50 PM - 06:20 PM]",
    "GEN7226 (Sec 28) - TBA [R 04:50 PM - 06:20 PM]",
    "GEN7226 (Sec 29) - TBA [R 03:10 PM - 04:40 PM]",
    "GEN7226 (Sec 29) - TBA [S 03:10 PM - 04:40 PM]",
    "GEN7226 (Sec 30) - TBA [S 04:50 PM - 06:20 PM]",
    "GEN7226 (Sec 30) - TBA [R 04:50 PM - 06:20 PM]",
    "MAT7100 (Sec 1) - UM [MW 10:10 AM - 11:40 AM]",
    "MAT7100 (Sec 2) - KMA [MW 03:10 PM - 04:40 PM]",
    "MAT7100 (Sec 3) - CYNTHIA [MW 03:10 PM - 04:40 PM]",
    "MAT7100 (Sec 4) - AFD [S 08:30 AM - 10:00 AM]",
    "MAT7100 (Sec 4) - AFD [T 08:30 AM - 10:00 AM]",
    "MAT7100 (Sec 5) - MARF [TR 10:10 AM - 11:40 AM]",
    "MAT7100 (Sec 6) - UM [MW 03:10 PM - 04:40 PM]",
    "MAT7100 (Sec 7) - PPC [MW 10:10 AM - 11:40 AM]",
    "MAT7100 (Sec 8) - MARF [TR 08:30 AM - 10:00 AM]",
    "MAT7100 (Sec 9) - KMA [MW 01:30 PM - 03:00 PM]",
    "MAT7100 (Sec 10) - CYNTHIA [MW 08:30 AM - 10:00 AM]",
    "MAT7100 (Sec 11) - TBA3 [T 08:30 AM - 10:00 AM]",
    "MAT7100 (Sec 11) - TBA3 [R 08:30 AM - 10:00 AM]",
    "MAT7110 (Sec 1) - MASM [MW 01:30 PM - 03:00 PM]",
    "MAT7110 (Sec 2) - MAAM [S 10:10 AM - 11:40 AM]",
    "MAT7110 (Sec 2) - MAAM [T 10:10 AM - 11:40 AM]",
    "MAT7110 (Sec 3) - STO [ST 04:50 PM - 06:20 PM]",
    "MAT7110 (Sec 4) - MSNR [MW 03:10 PM - 04:40 PM]",
    "MAT7110 (Sec 5) - ABONTI [SR 11:50 AM - 01:20 PM]",
    "MAT7110 (Sec 6) - SYJ [MW 08:30 AM - 10:00 AM]",
    "MAT7110 (Sec 7) - MSNR [T 08:30 AM - 10:00 AM]",
    "MAT7110 (Sec 7) - MSNR [R 08:30 AM - 10:00 AM]",
    "MAT7110 (Sec 8) - GQH [MW 08:30 AM - 10:00 AM]",
    "MAT7110 (Sec 9) - ABONTI [TR 08:30 AM - 10:00 AM]",
    "MAT7110 (Sec 10) - NTM [MW 04:50 PM - 06:20 PM]",
    "MAT7110 (Sec 11) - SANJANA [S 03:10 PM - 04:40 PM]",
    "MAT7110 (Sec 11) - SANJANA [T 03:10 PM - 04:40 PM]",
    "MAT7110 (Sec 12) - SYJ [MW 03:10 PM - 04:40 PM]",
    "MAT7110 (Sec 13) - MAAM [T 03:10 PM - 04:40 PM]",
    "MAT7110 (Sec 13) - MAAM [R 03:10 PM - 04:40 PM]",
    "MAT7211 (Sec 1) - TMNA [R 11:50 AM - 01:20 PM]",
    "MAT7211 (Sec 1) - TMNA [T 11:50 AM - 01:20 PM]",
    "MAT7211 (Sec 2) - KMM [MW 01:30 PM - 03:00 PM]",
    "MAT7211 (Sec 3) - MOAK [TR 08:30 AM - 10:00 AM]",
    "MAT7211 (Sec 4) - SADIA [MW 04:50 PM - 06:20 PM]",
    "MAT7211 (Sec 5) - SADIA [T 01:30 PM - 03:00 PM]",
    "MAT7211 (Sec 5) - SADIA [R 01:30 PM - 03:00 PM]",
    "MAT7211 (Sec 6) - MOAK [T 10:10 AM - 11:40 AM]",
    "MAT7211 (Sec 6) - MOAK [R 10:10 AM - 11:40 AM]",
    "MAT7211 (Sec 7) - SSM [SR 04:50 PM - 06:20 PM]",
    "MAT7211 (Sec 8) - BKN [SR 01:30 PM - 03:00 PM]",
    "MAT7211 (Sec 9) - SSM [MW 10:10 AM - 11:40 AM]",
    "MDS530 (Sec 1) - DZK [A 09:00 AM - 12:00 PM]",
    "MDS640 (Sec 1) - DZK [A 12:10 PM - 03:10 PM]",
    "MDS660 (Sec 1) - DIAK [F 09:00 AM - 12:00 PM]",
    "EEE101 (Sec 1) - DAH [TR 08:30 AM - 10:00 AM]",
    "EEE101 (Sec 1) - DFP [S 10:10 AM - 12:10 PM]",
    "EEE101 (Sec 1) - DFP [S 10:10 AM - 12:10 PM]",
    "EEE101 (Sec 2) - ADRN [R 01:30 PM - 03:30 PM]",
    "EEE101 (Sec 2) - DAH [MW 11:50 AM - 01:20 PM]",
    "EEE101 (Sec 3) - DMMUR [MW 08:30 AM - 10:00 AM]",
    "EEE101 (Sec 3) - DMMUR [S 01:30 PM - 03:30 PM]",
    "EEE101 (Sec 3) - DMMUR [S 01:30 PM - 03:30 PM]",
    "EEE101 (Sec 4) - TBA [R 04:50 PM - 06:20 PM]",
    "EEE101 (Sec 4) - TBA [T 10:10 AM - 12:10 PM]",
    "EEE101 (Sec 4) - TBA [T 10:10 AM - 12:10 PM]",
    "EEE101 (Sec 4) - TBA [T 04:50 PM - 06:20 PM]",
    "EEE101 (Sec 5) - TBA [R 01:30 PM - 03:00 PM]",
    "EEE101 (Sec 5) - TBA [S 01:30 PM - 03:00 PM]",
    "EEE101 (Sec 5) - TBA [M 08:00 AM - 10:00 AM]",
    "EEE101 (Sec 5) - TBA [M 08:00 AM - 10:00 AM]",
    "EEE101 (Sec 6) - TBA [W 08:00 AM - 10:00 AM]",
    "EEE101 (Sec 6) - TBA [S 08:30 AM - 10:00 AM]",
    "EEE101 (Sec 6) - TBA [R 08:30 AM - 10:00 AM]",
    "EEE101 (Sec 6) - TBA [W 08:00 AM - 10:00 AM]",
    "EEE102 (Sec 1) - KHA [MW 01:30 PM - 03:00 PM]",
    "EEE102 (Sec 1) - KHA [S 10:10 AM - 12:10 PM]",
    "EEE102 (Sec 2) - DMRK [S 08:00 AM - 10:00 AM]",
    "EEE102 (Sec 2) - DMRK [TR 08:30 AM - 10:00 AM]",
    "EEE102 (Sec 3) - DMRK [T 11:50 AM - 01:20 PM]",
    "EEE102 (Sec 3) - DMRK [M 08:00 AM - 10:00 AM]",
    "EEE102 (Sec 3) - DMRK [R 11:50 AM - 01:20 PM]",
    "EEE102 (Sec 4) - TBA [T 01:30 PM - 03:30 PM]",
    "EEE102 (Sec 4) - TBA [MW 04:50 PM - 06:20 PM]",
    "EEE105 (Sec 1) - TBA [S 04:50 PM - 06:20 PM]",
    "EEE105 (Sec 1) - TBA [T 04:50 PM - 06:50 PM]",
    "EEE105 (Sec 1) - TBA [R 04:50 PM - 06:20 PM]",
    "EEE105 (Sec 2) - TBA [R 01:30 PM - 03:00 PM]",
    "EEE105 (Sec 2) - TAUSIF [S 04:50 PM - 06:50 PM]",
    "EEE105 (Sec 2) - TBA [S 01:30 PM - 03:00 PM]",
    "EEE105 (Sec 3) - FMA [M 01:30 PM - 03:00 PM]",
    "EEE105 (Sec 3) - FMA [S 01:30 PM - 03:30 PM]",
    "EEE105 (Sec 3) - FMA [W 01:30 PM - 03:00 PM]",
    "EEE165 (Sec 1) - TBA [S 03:10 PM - 04:40 PM]",
    "EEE165 (Sec 1) - TBA [R 03:10 PM - 04:40 PM]",
    "EEE165 (Sec 2) - TBA [R 04:50 PM - 06:20 PM]",
    "EEE165 (Sec 2) - TBA [S 04:50 PM - 06:20 PM]",
    "EEE201 (Sec 1) - DMMUR [MW 11:50 AM - 01:20 PM]",
    "EEE201 (Sec 1) - DMMUR [T 01:30 PM - 03:30 PM]",
    "EEE201 (Sec 1) - DMMUR [T 01:30 PM - 03:30 PM]",
    "EEE201 (Sec 2) - TBA [M 10:10 AM - 12:10 PM]",
    "EEE201 (Sec 2) - TBA [M 10:10 AM - 12:10 PM]",
    "EEE201 (Sec 2) - TBA [T 04:50 PM - 06:20 PM]",
    "EEE201 (Sec 2) - TBA [R 04:50 PM - 06:20 PM]",
    "EEE201 (Sec 3) - DMMUR [T 10:10 AM - 11:40 AM]",
    "EEE201 (Sec 3) - DMMUR [S 10:10 AM - 11:40 AM]",
    "EEE201 (Sec 3) - DMMUR [R 10:10 AM - 12:10 PM]",
    "EEE201 (Sec 3) - DMMUR [R 10:10 AM - 12:10 PM]",
    "EEE202 (Sec 1) - KNS [M 01:30 PM - 03:30 PM]",
    "EEE202 (Sec 1) - KNS [SR 11:50 AM - 01:20 PM]",
    "EEE202 (Sec 2) - KNS [TR 03:10 PM - 04:40 PM]",
    "EEE202 (Sec 2) - DMMAH [S 01:30 PM - 03:30 PM]",
    "EEE202 (Sec 3) - KNS [T 10:10 AM - 12:10 PM]",
    "EEE202 (Sec 3) - KNS [MW 11:50 AM - 01:20 PM]",
    "EEE204 (Sec 1) - RZS [W 01:30 PM - 03:00 PM]",
    "EEE204 (Sec 1) - RZS [T 08:00 AM - 10:00 AM]",
    "EEE204 (Sec 1) - RZS [M 01:30 PM - 03:00 PM]",
    "EEE204 (Sec 2) - RZS [R 01:30 PM - 03:00 PM]",
    "EEE204 (Sec 2) - RZS [W 08:00 AM - 10:00 AM]",
    "EEE204 (Sec 2) - RZS [S 01:30 PM - 03:00 PM]",
    "EEE204 (Sec 3) - RZS [S 10:10 AM - 11:40 AM]",
    "EEE204 (Sec 3) - RZS [R 10:10 AM - 12:10 PM]",
    "EEE204 (Sec 3) - RZS [T 10:10 AM - 11:40 AM]",
    "EEE205 (Sec 1) - TBA [S 04:50 PM - 06:50 PM]",
    "EEE205 (Sec 1) - DMRK [MW 01:30 PM - 03:00 PM]",
    "EEE205 (Sec 2) - TBA [S 04:50 PM - 06:20 PM]",
    "EEE205 (Sec 2) - TBA [M 10:10 AM - 12:10 PM]",
    "EEE205 (Sec 2) - TBA [R 04:50 PM - 06:20 PM]",
    "EEE205 (Sec 3) - TBA [R 08:30 AM - 10:00 AM]",
    "EEE205 (Sec 3) - TBA [T 01:30 PM - 03:30 PM]",
    "EEE205 (Sec 3) - TBA [S 08:30 AM - 10:00 AM]",
    "EEE300 (Sec 1) - ADRN [ST 04:50 PM - 06:20 PM]",
    "EEE300 (Sec 2) - TBA [T 04:50 PM - 06:20 PM]",
    "EEE300 (Sec 2) - TBA [R 04:50 PM - 06:20 PM]",
    "EEE301 (Sec 1) - SMNP [TR 03:10 PM - 04:40 PM]",
    "EEE301 (Sec 1) - KHA [S 01:30 PM - 03:30 PM]",
    "EEE301 (Sec 2) - SMNP [S 08:00 AM - 10:00 AM]",
    "EEE301 (Sec 2) - SMNP [TR 08:30 AM - 10:00 AM]",
    "EEE303 (Sec 1) - DFP [MW 03:10 PM - 04:40 PM]",
    "EEE303 (Sec 2) - DFP [T 11:50 AM - 01:20 PM]",
    "EEE303 (Sec 2) - DFP [R 11:50 AM - 01:20 PM]",
    "EEE304 (Sec 1) - DRAH [T 10:10 AM - 11:40 AM]",
    "EEE304 (Sec 1) - DRAH [S 10:10 AM - 11:40 AM]",
    "EEE304 (Sec 1) - DRAH [M 04:50 PM - 06:50 PM]",
    "EEE304 (Sec 1) - DRAH [M 04:50 PM - 06:50 PM]",
    "EEE304 (Sec 2) - SMNP [T 10:10 AM - 12:10 PM]",
    "EEE304 (Sec 2) - SMNP [T 10:10 AM - 12:10 PM]",
    "EEE304 (Sec 2) - DRAH [MW 11:50 AM - 01:20 PM]",
    "EEE305 (Sec 1) - RNS [R 01:30 PM - 03:00 PM]",
    "EEE305 (Sec 1) - RNS [T 01:30 PM - 03:00 PM]",
    "EEE305 (Sec 2) - TBA [S 03:10 PM - 04:40 PM]",
    "EEE305 (Sec 2) - TBA [R 03:10 PM - 04:40 PM]",
    "EEE306 (Sec 1) - MMAI [T 10:10 AM - 11:40 AM]",
    "EEE306 (Sec 1) - MMAI [S 10:10 AM - 11:40 AM]",
    "EEE306 (Sec 1) - MMAI [R 08:00 AM - 10:00 AM]",
    "EEE306 (Sec 1) - MMAI [R 08:00 AM - 10:00 AM]",
    "EEE306 (Sec 2) - MMAI [T 08:00 AM - 10:00 AM]",
    "EEE306 (Sec 2) - MMAI [T 08:00 AM - 10:00 AM]",
    "EEE306 (Sec 2) - MMAI [M 10:10 AM - 11:40 AM]",
    "EEE306 (Sec 2) - MMAI [W 10:10 AM - 11:40 AM]",
    "EEE307 (Sec 1) - ADRN [MW 03:10 PM - 04:40 PM]",
    "EEE307 (Sec 1) - ADRN [S 01:30 PM - 03:30 PM]",
    "EEE307 (Sec 2) - ADRN [T 01:30 PM - 03:30 PM]",
    "EEE307 (Sec 2) - ADRN [MW 11:50 AM - 01:20 PM]",
    "EEE308 (Sec 1) - RNS [TR 03:10 PM - 04:40 PM]",
    "EEE308 (Sec 2) - TBA [S 10:10 AM - 11:40 AM]",
    "EEE308 (Sec 2) - TBA [R 10:10 AM - 11:40 AM]",
    "EEE309 (Sec 1) - HAB [MW 08:30 AM - 10:00 AM]",
    "EEE309 (Sec 1) - HAB [T 08:00 AM - 10:00 AM]",
    "EEE309 (Sec 2) - HAB [R 08:00 AM - 10:00 AM]",
    "EEE309 (Sec 2) - HAB [S 11:50 AM - 01:20 PM]",
    "EEE309 (Sec 2) - HAB [T 11:50 AM - 01:20 PM]",
    "EEE399 (Sec 1) - MMKR [MW 08:30 AM - 10:00 AM]",
    "EEE399 (Sec 2) - TBA [T 08:30 AM - 10:00 AM]",
    "EEE399 (Sec 2) - TBA [R 08:30 AM - 10:00 AM]",
    "EEE400A (Sec 1) - HAB [M 10:10 AM - 11:40 AM]",
    "EEE400A (Sec 2) - HAB [R 10:10 AM - 11:40 AM]",
    "EEE402 (Sec 1) - TBA [MW 04:50 PM - 06:20 PM]",
    "EEE402 (Sec 1) - TBA [T 01:30 PM - 03:30 PM]",
    "EEE402 (Sec 1) - TBA [T 01:30 PM - 03:30 PM]",
    "EEE403 (Sec 1) - MMAI [MW 08:30 AM - 10:00 AM]",
    "EEE416 (Sec 1) - DMMAH [MW 10:10 AM - 11:40 AM]",
    "EEE416 (Sec 1) - DMMAH [M 01:30 PM - 03:30 PM]",
    "EEE416 (Sec 2) - DMMAH [W 01:30 PM - 03:30 PM]",
    "EEE416 (Sec 2) - DMMAH [SR 11:50 AM - 01:20 PM]",
    "EEE417 (Sec 1) - KHA [TR 11:50 AM - 01:20 PM]",
    "EEE421 (Sec 1) - DFP [ST 03:10 PM - 04:40 PM]",
    "EEE421 (Sec 1) - DFP [R 01:30 PM - 03:30 PM]",
    "EEE421 (Sec 1) - DFP [R 01:30 PM - 03:30 PM]",
    "EEE433 (Sec 1) - FMA [S 04:50 PM - 06:50 PM]",
    "EEE433 (Sec 1) - FMA [TR 04:50 PM - 06:20 PM]",
    "EEE436 (Sec 1) - FMA [M 04:50 PM - 06:20 PM]",
    "EEE436 (Sec 1) - FMA [W 04:50 PM - 06:20 PM]",
    "EEE441 (Sec 1) - SMNP [MW 08:30 AM - 10:00 AM]",
    "EEE445 (Sec 1) - DAH [TR 10:10 AM - 11:40 AM]",
    "EEE447 (Sec 1) - DRAH [ST 01:30 PM - 03:00 PM]",
    "EEE447 (Sec 1) - DRAH [R 08:00 AM - 10:00 AM]",
    "CE_451 (Sec 1) - DMTS [M 08:00 AM - 10:00 AM]",
    "CE_451 (Sec 1) - DMTS [MW 11:50 AM - 01:20 PM]",
    "CE_461 (Sec 1) - KASB [TR 08:30 AM - 10:00 AM]",
    "CE401 (Sec 1) - FYH [SR 10:10 AM - 11:40 AM]",
    "CE410 (Sec 1) - TAJWAR [T 08:00 AM - 10:00 AM]",
    "CE411 (Sec 1) - TBA [SR 10:10 AM - 11:40 AM]",
    "CE412 (Sec 1) - ALHAZ [W 08:00 AM - 10:00 AM]",
    "CE415 (Sec 1) - SAIFUL [S 10:10 AM - 12:10 PM]",
    "CE417 (Sec 1) - SAIFUL [M 03:10 PM - 05:10 PM]",
    "CE433 (Sec 1) - JTH [ST 04:50 PM - 06:20 PM]",
    "CE441 (Sec 1) - TBA3 [S 11:50 AM - 01:20 PM]",
    "CE441 (Sec 1) - TBA3 [R 11:50 AM - 01:20 PM]",
    "CE453 (Sec 1) - DMTS [MW 11:50 AM - 01:20 PM]",
    "CE453 (Sec 1) - DMTS [M 08:00 AM - 10:00 AM]",
    "CE454 (Sec 1) - KMSN [W 04:50 PM - 06:50 PM]",
    "CE455 (Sec 1) - KMSN [M 01:30 PM - 03:30 PM]",
    "CE459 (Sec 1) - MNZ [W 01:30 PM - 03:30 PM]",
    "CE463 (Sec 1) - KASB [TR 08:30 AM - 10:00 AM]",
    "CE7100 (Sec 1) - TAJWAR [T 11:50 AM - 01:50 PM]",
    "CE7100 (Sec 2) - KASB [T 02:00 PM - 04:00 PM]",
    "CE7100 (Sec 3) - TBA [T 08:00 AM - 10:00 AM]",
    "CE7101 (Sec 1) - DMNH [MW 03:10 PM - 04:40 PM]",
    "CE7101 (Sec 2) - DMTS [MW 10:10 AM - 11:40 AM]",
    "CE7101 (Sec 3) - TBA [S 01:30 PM - 03:00 PM]",
    "CE7101 (Sec 3) - TBA [R 01:30 PM - 03:00 PM]",
    "CE7102 (Sec 1) - JTH [W 10:10 AM - 12:10 PM]",
    "CE7102 (Sec 2) - MNZ [R 08:00 AM - 10:00 AM]",
    "CE7102 (Sec 3) - MNZ [S 04:50 PM - 06:50 PM]",
    "CE7103 (Sec 1) - TAJWAR [MW 01:30 PM - 03:00 PM]",
    "CE7103 (Sec 1) - TAJWAR [W 08:00 AM - 10:00 AM]",
    "CE7200 (Sec 1) - JTH [W 08:00 AM - 10:00 AM]",
    "CE7200 (Sec 2) - ALHAZ [R 10:10 AM - 12:10 PM]",
    "CE7201 (Sec 1) - DMTS [TR 10:10 AM - 11:40 AM]",
    "CE7201 (Sec 1) - DMTS [S 01:30 PM - 03:30 PM]",
    "CE7201 (Sec 2) - FYH [W 10:10 AM - 12:10 PM]",
    "CE7201 (Sec 2) - FYH [MW 08:30 AM - 10:00 AM]",
    "CE7203 (Sec 1) - DMRN [ST 03:10 PM - 04:40 PM]",
    "CE7203 (Sec 2) - JTH [MW 01:30 PM - 03:00 PM]",
    "CE7208 (Sec 1) - TBA [T 11:50 AM - 01:50 PM]",
    "CE7208 (Sec 2) - DMTS [M 03:10 PM - 05:10 PM]",
    "CE7211 (Sec 1) - DMNH [MW 10:10 AM - 11:40 AM]",
    "CE7211 (Sec 1) - TAJWAR [W 03:10 PM - 05:10 PM]",
    "CE7211 (Sec 2) - ALHAZ [R 08:00 AM - 10:00 AM]",
    "CE7211 (Sec 2) - ALHAZ [ST 10:10 AM - 11:40 AM]",
    "CE7211 (Sec 3) - ALHAZ [ST 04:50 PM - 06:20 PM]",
    "CE7211 (Sec 3) - ALHAZ [W 10:10 AM - 12:10 PM]",
    "CE7213 (Sec 1) - TBA [ST 04:50 PM - 06:20 PM]",
    "CE7213 (Sec 2) - FYH [S 11:50 AM - 01:20 PM]",
    "CE7213 (Sec 2) - FYH [R 11:50 AM - 01:20 PM]",
    "CE7227 (Sec 1) - DMKT [R 01:30 PM - 03:00 PM]",
    "CE7227 (Sec 1) - DMKT [S 01:30 PM - 03:00 PM]",
    "CE7227 (Sec 1) - DMKT [M 01:30 PM - 03:30 PM]",
    "CE7227 (Sec 2) - ALHAZ [S 01:30 PM - 03:30 PM]",
    "CE7227 (Sec 2) - ALHAZ [TR 01:30 PM - 03:00 PM]",
    "CE7227 (Sec 3) - JTH [TR 01:30 PM - 03:00 PM]",
    "CE7227 (Sec 3) - JTH [S 01:30 PM - 03:30 PM]",
    "CE7261 (Sec 1) - KASB [R 11:50 AM - 01:20 PM]",
    "CE7261 (Sec 1) - KASB [S 11:50 AM - 01:20 PM]",
    "CE7261 (Sec 1) - KASB [S 01:30 PM - 03:30 PM]",
    "CE7261 (Sec 2) - SADIK [T 02:00 PM - 04:00 PM]",
    "CE7261 (Sec 2) - SADIK [MW 01:30 PM - 03:00 PM]",
    "CE7301 (Sec 1) - TBA [MW 04:50 PM - 06:20 PM]",
    "CE7301 (Sec 2) - AKMI [TR 10:10 AM - 11:40 AM]",
    "CE7311 (Sec 1) - DMKT [ST 03:10 PM - 04:40 PM]",
    "CE7311 (Sec 2) - DMNH [ST 03:10 PM - 04:40 PM]",
    "CE7315 (Sec 1) - SAIFUL [ST 03:10 PM - 04:40 PM]",
    "CE7315 (Sec 1) - SAIFUL [T 11:50 AM - 01:50 PM]",
    "CE7319 (Sec 1) - TAJWAR [S 08:00 AM - 10:00 AM]",
    "CE7319 (Sec 1) - TAJWAR [SR 10:10 AM - 11:40 AM]",
    "CE7331 (Sec 1) - SADIK [TR 11:50 AM - 01:20 PM]",
    "CE7331 (Sec 1) - SADIK [S 10:10 AM - 12:10 PM]",
    "CE7331 (Sec 2) - SADIK [M 10:10 AM - 12:10 PM]",
    "CE7331 (Sec 2) - SADIK [MW 04:50 PM - 06:20 PM]",
    "CE7341 (Sec 1) - DMKT [T 10:10 AM - 11:40 AM]",
    "CE7341 (Sec 1) - DMKT [W 10:10 AM - 01:10 PM]",
    "CE7341 (Sec 1) - DMKT [R 10:10 AM - 11:40 AM]",
    "CE7351 (Sec 1) - FYH [ST 03:10 PM - 04:40 PM]",
    "CE7361 (Sec 1) - KASB [MW 10:10 AM - 11:40 AM]",
    "CE7361 (Sec 1) - KASB [M 11:50 AM - 02:50 PM]",
    "INF7101 (Sec 1) - DDB [ST 11:50 AM - 01:20 PM]",
    "INF7101 (Sec 2) - DDB [MW 08:30 AM - 10:00 AM]",
    "INF7102 (Sec 1) - ARSN [T 03:10 PM - 04:40 PM]",
    "INF7102 (Sec 1) - ARSN [R 03:10 PM - 04:40 PM]",
    "INF7103 (Sec 1) - KMGH [R 10:10 AM - 11:40 AM]",
    "INF7103 (Sec 1) - KMGH [S 10:10 AM - 11:40 AM]",
    "INF7103 (Sec 2) - NAZMUL [SR 08:30 AM - 10:00 AM]",
    "INF7104 (Sec 1) - KMGH [SR 08:30 AM - 10:00 AM]",
    "INF7105 (Sec 1) - RAISA [SR 10:10 AM - 11:40 AM]",
    "INF7105 (Sec 2) - ASHIK [T 03:10 PM - 04:40 PM]",
    "INF7105 (Sec 2) - ASHIK [R 03:10 PM - 04:40 PM]",
    "INF7105 (Sec 3) - ASHIK [R 01:30 PM - 03:00 PM]",
    "INF7105 (Sec 3) - ASHIK [S 01:30 PM - 03:00 PM]",
    "INF7107 (Sec 1) - RRN [ST 03:10 PM - 04:40 PM]",
    "INF7107 (Sec 2) - AIA [SR 01:30 PM - 03:00 PM]",
    "INF7201 (Sec 1) - HNI [TR 03:10 PM - 04:40 PM]",
    "INF7201 (Sec 2) - AIA [SR 03:10 PM - 04:40 PM]",
    "INF7202 (Sec 1) - ARSN [S 11:50 AM - 01:20 PM]",
    "INF7202 (Sec 1) - ARSN [R 11:50 AM - 01:20 PM]",
    "INF7202 (Sec 2) - ARSN [MW 10:10 AM - 11:40 AM]",
    "INF7206 (Sec 1) - HNI [MW 11:50 AM - 01:20 PM]",
    "INF7206 (Sec 2) - HNI [MW 03:10 PM - 04:40 PM]",
    "INF7207 (Sec 1) - RAISA [ST 08:30 AM - 10:00 AM]",
    "INF7207 (Sec 2) - RAISA [MW 04:50 PM - 06:20 PM]",
    "INF7208 (Sec 1) - DMRZ [MW 03:10 PM - 04:40 PM]",
    "INF7208 (Sec 2) - DMRZ [MW 04:50 PM - 06:20 PM]",
    "INF7210 (Sec 1) - MNM [MW 01:30 PM - 03:00 PM]",
    "INF7210 (Sec 2) - MNM [MW 03:10 PM - 04:40 PM]",
    "INF7301 (Sec 1) - DDB [ST 08:30 AM - 10:00 AM]",
    "INF7301 (Sec 2) - DDB [MW 11:50 AM - 01:20 PM]",
    "INF7306 (Sec 1) - RRN [MW 10:10 AM - 11:40 AM]",
    "INF7306 (Sec 2) - RRN [MW 03:10 PM - 04:40 PM]",
    "INF7308 (Sec 1) - RRN [SR 10:10 AM - 11:40 AM]",
    "INF7308 (Sec 1) - RRN [T 10:10 AM - 12:10 PM]",
    "INF7401 (Sec 1) - HNI [S 01:30 PM - 03:30 PM]",
    "INF7401 (Sec 1) - HNI [T 11:50 AM - 01:20 PM]",
    "INF7401 (Sec 1) - HNI [R 11:50 AM - 01:20 PM]",
    "INF7401 (Sec 2) - ARSN [MW 03:10 PM - 04:40 PM]",
    "INF7401 (Sec 2) - ARSN [T 08:00 AM - 10:00 AM]",
    "INF7402 (Sec 1) - DSMM [M 01:30 PM - 03:30 PM]",
    "INF7402 (Sec 1) - DSMM [MW 10:10 AM - 11:40 AM]",
    "INF7402 (Sec 2) - DSMM [MW 11:50 AM - 01:20 PM]",
    "INF7402 (Sec 2) - DSMM [W 08:00 AM - 10:00 AM]",
    "INF7403 (Sec 1) - DMSL [S 10:10 AM - 12:10 PM]",
    "INF7403 (Sec 1) - DMSL [MW 10:10 AM - 11:40 AM]",
    "INF7403 (Sec 2) - DMSL [R 10:10 AM - 12:10 PM]",
    "INF7403 (Sec 2) - DMSL [MW 01:30 PM - 03:00 PM]",
    "INF7404 (Sec 1) - ASHIK [MW 04:50 PM - 06:20 PM]",
    "INF7404 (Sec 1) - ASHIK [S 08:00 AM - 10:00 AM]",
    "INF7404 (Sec 2) - ASHIK [S 11:50 AM - 01:20 PM]",
    "INF7404 (Sec 2) - ASHIK [R 11:50 AM - 01:20 PM]",
    "INF7404 (Sec 2) - ASHIK [W 01:30 PM - 03:30 PM]",
    "INF7406 (Sec 1) - DMSL [SR 01:30 PM - 03:00 PM]",
    "INF7406 (Sec 2) - RAISA [TR 03:10 PM - 04:40 PM]",
    "INF7498 (Sec 1) - TBA [TBA 12:00 AM - 12:00 AM]",
    "INF7499 (Sec 1) - TBA [TBA 12:00 AM - 12:00 AM]",
    "ISL207 (Sec 1) - HNI [MW 11:50 AM - 01:20 PM]",
    "ISL207 (Sec 2) - HNI [MW 03:10 PM - 04:40 PM]",
    "ISL307 (Sec 1) - MNM [MW 01:30 PM - 03:00 PM]",
    "ISL307 (Sec 2) - MNM [MW 03:10 PM - 04:40 PM]",
    "ISL311 (Sec 1) - DMRZ [MW 03:10 PM - 04:40 PM]",
    "ISL311 (Sec 2) - DMRZ [MW 04:50 PM - 06:20 PM]",
    "ISL403 (Sec 1) - KMGH [SR 08:30 AM - 10:00 AM]",
    "ISL405 (Sec 1) - HNI [T 11:50 AM - 01:20 PM]",
    "ISL405 (Sec 1) - HNI [S 01:30 PM - 03:30 PM]",
    "ISL405 (Sec 1) - HNI [R 11:50 AM - 01:20 PM]",
    "ISL405 (Sec 2) - ARSN [MW 03:10 PM - 04:40 PM]",
    "ISL405 (Sec 2) - ARSN [T 08:00 AM - 10:00 AM]",
    "ISL406 (Sec 1) - DSMM [M 01:30 PM - 03:30 PM]",
    "ISL406 (Sec 1) - DSMM [MW 10:10 AM - 11:40 AM]",
    "ISL406 (Sec 2) - DSMM [MW 11:50 AM - 01:20 PM]",
    "ISL406 (Sec 2) - DSMM [W 08:00 AM - 10:00 AM]",
    "ISL407 (Sec 1) - DMSL [MW 10:10 AM - 11:40 AM]",
    "ISL407 (Sec 1) - DMSL [S 10:10 AM - 12:10 PM]",
    "ISL407 (Sec 2) - DMSL [MW 01:30 PM - 03:00 PM]",
    "ISL407 (Sec 2) - DMSL [R 10:10 AM - 12:10 PM]",
    "ISL408 (Sec 1) - DMSL [SR 01:30 PM - 03:00 PM]",
    "ISL408 (Sec 2) - RAISA [TR 03:10 PM - 04:40 PM]",
    "ISL409 (Sec 1) - ASHIK [MW 04:50 PM - 06:20 PM]",
    "ISL409 (Sec 1) - ASHIK [S 08:00 AM - 10:00 AM]",
    "ISL409 (Sec 2) - ASHIK [S 11:50 AM - 01:20 PM]",
    "ISL409 (Sec 2) - ASHIK [R 11:50 AM - 01:20 PM]",
    "ISL409 (Sec 2) - ASHIK [W 01:30 PM - 03:30 PM]",
    "ISL498 (Sec 1) - TBA [TBA 12:00 AM - 12:00 AM]",
    "ISL499 (Sec 1) - TBA [TBA 12:00 AM - 12:00 AM]",
    "LAW0421-101 (Sec 1) - NADIA [MR 11:35 AM - 12:50 PM]",
    "LAW0421-101 (Sec 2) - SKMR [S 05:15 PM - 06:30 PM]",
    "LAW0421-101 (Sec 2) - SKMR [T 05:15 PM - 06:30 PM]",
    "LAW0421-102 (Sec 1) - AHABIB [A 11:40 AM - 02:10 PM]",
    "LAW0421-102 (Sec 2) - FRS [S 03:50 PM - 05:05 PM]",
    "LAW0421-102 (Sec 2) - FRS [T 03:50 PM - 05:05 PM]",
    "LAW0421-104 (Sec 1) - NADIA [S 11:35 AM - 12:50 PM]",
    "LAW0421-104 (Sec 1) - NADIA [W 11:35 AM - 12:50 PM]",
    "LAW0421-104 (Sec 2) - OISHE [TR 11:35 AM - 12:50 PM]",
    "LAW0421-107 (Sec 1) - SHSR [S 11:35 AM - 12:50 PM]",
    "LAW0421-107 (Sec 1) - SHSR [W 11:35 AM - 12:50 PM]",
    "LAW0421-107 (Sec 2) - FRS [SW 02:25 PM - 03:40 PM]",
    "LAW0421-109 (Sec 1) - OISHE [MW 03:50 PM - 05:05 PM]",
    "LAW0421-109 (Sec 2) - SKMR [M 02:25 PM - 03:40 PM]",
    "LAW0421-109 (Sec 2) - SKMR [W 02:25 PM - 03:40 PM]",
    "LAW0421-110 (Sec 1) - AMF [F 03:00 PM - 05:30 PM]",
    "LAW0421-110 (Sec 2) - AMF [S 03:50 PM - 05:05 PM]",
    "LAW0421-110 (Sec 2) - AMF [S 05:15 PM - 06:30 PM]",
    "LAW0421-111 (Sec 1) - MHSL [T 03:50 PM - 05:05 PM]",
    "LAW0421-111 (Sec 1) - MHSL [R 03:50 PM - 05:05 PM]",
    "LAW0421-111 (Sec 2) - MHSL [MW 05:15 PM - 06:30 PM]",
    "LAW0421-115 (Sec 1) - OISHE [M 11:35 AM - 12:50 PM]",
    "LAW0421-115 (Sec 2) - OISHE [W 11:35 AM - 12:50 PM]",
    "LAW0421-202 (Sec 1) - NADIA [MR 02:25 PM - 03:40 PM]",
    "LAW0421-202 (Sec 2) - NAA [M 01:00 PM - 02:15 PM]",
    "LAW0421-202 (Sec 2) - NAA [W 01:00 PM - 02:15 PM]",
    "LAW0421-203 (Sec 1) - DNTM [ST 03:50 PM - 05:05 PM]",
    "LAW0421-203 (Sec 2) - FRS [MR 11:35 AM - 12:50 PM]",
    "LAW0421-204 (Sec 1) - NADIA [SW 02:25 PM - 03:40 PM]",
    "LAW0421-204 (Sec 2) - TANBIR [MW 08:45 AM - 10:00 AM]",
    "LAW0421-207 (Sec 1) - FRS [M 02:25 PM - 03:40 PM]",
    "LAW0421-207 (Sec 1) - FRS [R 02:25 PM - 03:40 PM]",
    "LAW0421-207 (Sec 2) - FRS [M 03:50 PM - 05:05 PM]",
    "LAW0421-207 (Sec 2) - FRS [W 03:50 PM - 05:05 PM]",
    "LAW0421-210 (Sec 1) - NBF [MW 11:35 AM - 12:50 PM]",
    "LAW0421-210 (Sec 2) - SMUA [ST 02:25 PM - 03:40 PM]",
    "LAW0421-211 (Sec 1) - RMD [MW 08:45 AM - 10:00 AM]",
    "LAW0421-211 (Sec 2) - NBF [S 11:35 AM - 12:50 PM]",
    "LAW0421-211 (Sec 2) - NBF [R 11:35 AM - 12:50 PM]",
    "LAW0421-212 (Sec 1) - SHSR [S 01:00 PM - 02:15 PM]",
    "LAW0421-212 (Sec 1) - SHSR [R 01:00 PM - 02:15 PM]",
    "LAW0421-212 (Sec 2) - SKMR [MW 05:15 PM - 06:30 PM]",
    "LAW0421-213 (Sec 1) - SMUA [T 11:35 AM - 12:50 PM]",
    "LAW0421-213 (Sec 1) - SMUA [R 11:35 AM - 12:50 PM]",
    "LAW0421-213 (Sec 2) - SMUA [TR 10:10 AM - 11:25 AM]",
    "LAW0421-214 (Sec 1) - DMHN [ST 01:00 PM - 02:15 PM]",
    "LAW0421-214 (Sec 2) - DMHN [ST 02:25 PM - 03:40 PM]",
    "LAW0421-215 (Sec 1) - OISHE [M 10:10 AM - 11:25 AM]",
    "LAW0421-215 (Sec 2) - OISHE [W 10:10 AM - 11:25 AM]",
    "LAW0421-302 (Sec 1) - SHSR [M 01:00 PM - 02:15 PM]",
    "LAW0421-302 (Sec 1) - SHSR [W 01:00 PM - 02:15 PM]",
    "LAW0421-302 (Sec 2) - NBF [S 01:00 PM - 02:15 PM]",
    "LAW0421-302 (Sec 2) - NBF [T 01:00 PM - 02:15 PM]",
    "LAW0421-308 (Sec 1) - DRIM [ST 01:00 PM - 02:15 PM]",
    "LAW0421-308 (Sec 2) - DRIM [ST 11:35 AM - 12:50 PM]",
    "LAW0421-310 (Sec 1) - NADIA [ST 03:50 PM - 05:05 PM]",
    "LAW0421-310 (Sec 2) - SAMIDUL [F 08:00 AM - 10:30 AM]",
    "LAW0421-311 (Sec 1) - SSB [A 09:00 AM - 12:00 PM]",
    "LAW0421-311 (Sec 2) - ATT [A 08:00 AM - 10:30 AM]",
    "LAW0421-312 (Sec 1) - DNTM [MW 01:00 PM - 02:15 PM]",
    "LAW0421-312 (Sec 2) - RMD [ST 11:35 AM - 12:50 PM]",
    "LAW0421-314 (Sec 1) - RAIHAN [TR 05:15 PM - 06:30 PM]",
    "LAW0421-314 (Sec 2) - RAIHAN [R 03:50 PM - 05:05 PM]",
    "LAW0421-314 (Sec 2) - RAIHAN [R 02:25 PM - 03:40 PM]",
    "LAW0421-315 (Sec 1) - OISHE [T 10:10 AM - 11:25 AM]",
    "LAW0421-315 (Sec 2) - OISHE [R 10:10 AM - 11:25 AM]",
    "LAW0421-317 (Sec 1) - FARZANA [A 10:40 AM - 01:10 PM]",
    "LAW0421-317 (Sec 2) - NAA [SW 02:25 PM - 03:40 PM]",
    "LAW0421-410 (Sec 1) - SMUA [MW 01:00 PM - 02:15 PM]",
    "LAW0421-410 (Sec 2) - SSB [A 12:30 PM - 03:30 PM]",
    "LAW102 (Sec 1) - AHABIB [A 11:40 AM - 02:10 PM]",
    "LAW102 (Sec 2) - FRS [S 03:50 PM - 05:05 PM]",
    "LAW102 (Sec 2) - FRS [T 03:50 PM - 05:05 PM]",
    "LAW104 (Sec 1) - NADIA [S 11:35 AM - 12:50 PM]",
    "LAW104 (Sec 1) - NADIA [W 11:35 AM - 12:50 PM]",
    "LAW104 (Sec 2) - OISHE [TR 11:35 AM - 12:50 PM]",
    "LAW105 (Sec 2) - FRS [SW 02:25 PM - 03:40 PM]",
    "LAW106 (Sec 1) - NBF [MW 11:35 AM - 12:50 PM]",
    "LAW106 (Sec 2) - SMUA [ST 02:25 PM - 03:40 PM]",
    "LAW107 (Sec 2) - FRS [SW 02:25 PM - 03:40 PM]",
    "LAW108 (Sec 1) - NBF [TR 10:10 AM - 11:25 AM]",
    "LAW108 (Sec 2) - MN [ST 10:10 AM - 11:25 AM]",
    "LAW201 (Sec 1) - MOF [A 01:30 PM - 04:00 PM]",
    "LAW202 (Sec 2) - NAA [M 01:00 PM - 02:15 PM]",
    "LAW202 (Sec 2) - NAA [W 01:00 PM - 02:15 PM]",
    "LAW203 (Sec 2) - FRS [MR 11:35 AM - 12:50 PM]",
    "LAW204 (Sec 2) - TANBIR [MW 08:45 AM - 10:00 AM]",
    "LAW205 (Sec 2) - SKMR [M 02:25 PM - 03:40 PM]",
    "LAW205 (Sec 2) - SKMR [W 02:25 PM - 03:40 PM]",
    "LAW206 (Sec 1) - TBA [TR 03:50 PM - 05:05 PM]",
    "LAW208 (Sec 2) - DMHN [ST 02:25 PM - 03:40 PM]",
    "LAW209 (Sec 2) - MHSL [MW 05:15 PM - 06:30 PM]",
    "LAW301 (Sec 1) - TANBIR [ST 11:35 AM - 12:50 PM]",
    "LAW302 (Sec 1) - SKMR [T 02:25 PM - 03:40 PM]",
    "LAW302 (Sec 1) - SKMR [R 02:25 PM - 03:40 PM]",
    "LAW303 (Sec 2) - SMUA [TR 10:10 AM - 11:25 AM]",
    "LAW304 (Sec 1) - NBF [MW 10:10 AM - 11:25 AM]",
    "LAW305 (Sec 1) - NAA [MR 11:35 AM - 12:50 PM]",
    "LAW306 (Sec 1) - MHSL [T 05:15 PM - 06:30 PM]",
    "LAW306 (Sec 1) - MHSL [R 05:15 PM - 06:30 PM]",
    "LAW307 (Sec 1) - RMD [MW 10:10 AM - 11:25 AM]",
    "LAW308 (Sec 1) - TBA [TR 05:15 PM - 06:30 PM]",
    "LAW309 (Sec 1) - DNTM [ST 01:00 PM - 02:15 PM]",
    "LAW309 (Sec 2) - MN [MW 10:10 AM - 11:25 AM]",
    "LAW310 (Sec 1) - MN [TR 01:00 PM - 02:15 PM]",
    "LAW310 (Sec 2) - MOF [A 04:10 PM - 06:40 PM]",
    "LAW311 (Sec 1) - NAA [ST 10:10 AM - 11:25 AM]",
    "LAW311 (Sec 2) - FARZANA [T 02:25 PM - 03:40 PM]",
    "LAW311 (Sec 2) - FARZANA [T 03:50 PM - 05:05 PM]",
    "LAW312 (Sec 1) - RMD [ST 08:45 AM - 10:00 AM]",
    "LAW312 (Sec 2) - RMD [MW 01:00 PM - 02:15 PM]",
    "LAW401 (Sec 1) - SAMIDUL [F 10:40 AM - 01:10 PM]",
    "LAW401 (Sec 2) - MN [M 02:25 PM - 03:40 PM]",
    "LAW401 (Sec 2) - MN [R 02:25 PM - 03:40 PM]",
    "LAW402 (Sec 1) - MGB [F 10:40 AM - 01:10 PM]",
    "LAW402 (Sec 2) - ATT [A 10:40 AM - 01:10 PM]",
    "LAW403 (Sec 1) - DMHN [MW 03:50 PM - 05:05 PM]",
    "LAW404 (Sec 1) - TANBIR [MW 10:10 AM - 11:25 AM]",
    "LAW404 (Sec 2) - TANBIR [ST 10:10 AM - 11:25 AM]",
    "LAW404 (Sec 3) - SMUA [MW 02:25 PM - 03:40 PM]",
    "LAW405 (Sec 1) - MFQ [F 08:00 AM - 10:30 AM]",
    "LAW405 (Sec 2) - AHABIB [A 08:00 AM - 10:30 AM]",
    "LAW406 (Sec 1) - TBA [A 04:10 PM - 06:40 PM]",
    "LAW406 (Sec 1) - TBA [A 06:51 PM - 09:51 PM]",
    "LAW407 (Sec 1) - MGB [F 08:00 AM - 10:30 AM]",
    "LAW407 (Sec 2) - MFQ [F 10:40 AM - 01:10 PM]",
    "LAW408 (Sec 1) - SHSR [F 03:00 PM - 05:30 PM]",
    "LAW408 (Sec 2) - SHSR [F 05:40 PM - 08:10 PM]",
    "LAW409 (Sec 1) - OISHE [A 10:50 AM - 01:20 PM]",
    "LAW409 (Sec 2) - OISHE [A 01:30 PM - 04:00 PM]",
    "LLM0421-9501 (Sec 1) - SHUDA [A 12:01 PM - 02:59 PM]",
    "LLM0421-9505 (Sec 1) - DTI [F 06:00 PM - 09:00 PM]",
    "LLM0421-9506 (Sec 1) - DRIM [A 03:00 PM - 06:00 PM]",
    "LLM0421-9508 (Sec 1) - DRIM [F 09:00 AM - 12:00 PM]",
    "LLM0421-9511 (Sec 1) - DTI [F 03:00 PM - 05:59 PM]",
    "LLM0421-9513 (Sec 1) - DNTM [M 06:30 PM - 09:30 PM]",
    "LLM0421-9514 (Sec 1) - DMHN [M 06:30 PM - 09:30 PM]",
    "LLM0421-9515 (Sec 1) - PDSZ [A 09:00 AM - 12:00 PM]",
    "LLM0421-9520 (Sec 1) - DNTM [W 06:30 PM - 09:30 PM]",
    "LLM0421-9521 (Sec 1) - DMHN [T 06:30 PM - 09:30 PM]",
    "ACT7101 (Sec 1) - DACY [ST 11:50 AM - 01:20 PM]",
    "ACT7101 (Sec 2) - NHN [MW 03:10 PM - 04:40 PM]",
    "ACT7101 (Sec 3) - NHN [MW 04:50 PM - 06:20 PM]",
    "ACT7101 (Sec 4) - THD [MW 08:30 AM - 10:00 AM]",
    "ACT7101 (Sec 5) - RHM [SR 08:30 AM - 10:00 AM]",
    "ACT7101 (Sec 6) - TOMA [TR 01:30 PM - 03:00 PM]",
    "ACT7101 (Sec 7) - TOMA [SR 03:10 PM - 04:40 PM]",
    "ACT7101 (Sec 8) - NAMIRAH [TR 01:30 PM - 03:00 PM]",
    "ACT7101 (Sec 9) - NAMIRAH [SR 04:50 PM - 06:20 PM]",
    "ACT7101 (Sec 10) - NAMIRAH [MW 01:30 PM - 03:00 PM]",
    "ACT7101 (Sec 11) - FARIN [SR 08:30 AM - 10:00 AM]",
    "ACT7101 (Sec 12) - FARIN [TR 10:10 AM - 11:40 AM]",
    "ACT7101 (Sec 13) - DMMNR [MW 10:10 AM - 11:40 AM]",
    "ACT7201 (Sec 1) - MRDI [MW 10:10 AM - 11:40 AM]",
    "ACT7201 (Sec 2) - ZMD [MW 10:10 AM - 11:40 AM]",
    "ACT7201 (Sec 3) - ZMD [MW 11:50 AM - 01:20 PM]",
    "ACT7201 (Sec 4) - ZMD [TR 10:10 AM - 11:40 AM]",
    "ACT7201 (Sec 5) - NHN [TR 03:10 PM - 04:40 PM]",
    "ACT7201 (Sec 6) - NHN [SR 04:50 PM - 06:20 PM]",
    "ACT7201 (Sec 7) - TOMA [ST 04:50 PM - 06:20 PM]",
    "ACT7201 (Sec 8) - TOMA [MW 03:10 PM - 04:40 PM]",
    "ACT7201 (Sec 9) - NAMIRAH [MW 04:50 PM - 06:20 PM]",
    "ACT7301 (Sec 1) - RHM [ST 10:10 AM - 11:40 AM]",
    "ACT7301 (Sec 2) - RHM [MW 08:30 AM - 10:00 AM]",
    "ACT7301 (Sec 3) - DMJS [MW 11:50 AM - 01:20 PM]",
    "ACT7301 (Sec 4) - DMJS [MW 01:30 PM - 03:00 PM]",
    "ACT7401 (Sec 1) - DACY [ST 01:30 PM - 03:00 PM]",
    "ACT7401 (Sec 2) - MRDI [SR 11:50 AM - 01:20 PM]",
    "ACT7412 (Sec 1) - THD [SR 08:30 AM - 10:00 AM]",
    "ACT7412 (Sec 2) - THD [MW 10:10 AM - 11:40 AM]",
    "ACT7413 (Sec 1) - NCS [MW 10:10 AM - 11:40 AM]",
    "ACT7413 (Sec 2) - NCS [MW 11:50 AM - 01:20 PM]",
    "ACT7422 (Sec 1) - AKMAZ [MW 08:30 AM - 10:00 AM]",
    "ACT7422 (Sec 2) - AKMAZ [MW 10:10 AM - 11:40 AM]",
    "ACT7435 (Sec 1) - NCS [ST 10:10 AM - 11:40 AM]",
    "ACT7439 (Sec 1) - DMMNR [MW 08:30 AM - 10:00 AM]",
    "ACT7445 (Sec 1) - DACY [MW 01:30 PM - 03:00 PM]",
    "BUS101 (Sec 1) - MOKTAR [MW 01:30 PM - 03:00 PM]",
    "BUS101 (Sec 2) - MOKTAR [MW 03:10 PM - 04:40 PM]",
    "BUS101 (Sec 3) - HSM [MW 03:10 PM - 04:40 PM]",
    "BUS101 (Sec 4) - HSM [MW 04:50 PM - 06:20 PM]",
    "BUS101 (Sec 5) - MSIF [ST 03:10 PM - 04:40 PM]",
    "BUS101 (Sec 6) - NFI [ST 10:10 AM - 11:40 AM]",
    "BUS101 (Sec 7) - NFI [ST 11:50 AM - 01:20 PM]",
    "BUS101 (Sec 8) - DANZ [MW 08:30 AM - 10:00 AM]",
    "BUS101 (Sec 9) - DANZ [MW 10:10 AM - 11:40 AM]",
    "BUS101 (Sec 10) - SHARIFUL [MW 03:10 PM - 04:40 PM]",
    "BUS101 (Sec 11) - SHARIFUL [MW 04:50 PM - 06:20 PM]",
    "BUS7231 (Sec 1) - KB [ST 11:50 AM - 01:20 PM]",
    "BUS7231 (Sec 2) - KB [TR 03:10 PM - 04:40 PM]",
    "BUS7231 (Sec 3) - FZK [MW 04:50 PM - 06:20 PM]",
    "BUS7231 (Sec 4) - ASIFSAMI [MW 08:30 AM - 10:00 AM]",
    "BUS7231 (Sec 5) - ASIFSAMI [MW 01:30 PM - 03:00 PM]",
    "BUS7231 (Sec 6) - JMA [MW 10:10 AM - 11:40 AM]",
    "BUS7231 (Sec 7) - JMA [ST 04:50 PM - 06:20 PM]",
    "BUS7231 (Sec 8) - DMFI [MW 03:10 PM - 04:40 PM]",
    "BUS7231 (Sec 9) - DMFI [MW 04:50 PM - 06:20 PM]",
    "BUS7361 (Sec 1) - MHSL [ST 08:30 AM - 10:00 AM]",
    "BUS7361 (Sec 2) - MHSL [ST 01:30 PM - 03:00 PM]",
    "BUS7361 (Sec 3) - MN [MW 11:50 AM - 01:20 PM]",
    "BUS7361 (Sec 4) - SKMR [TR 11:50 AM - 01:20 PM]",
    "BUS7361 (Sec 5) - TANBIR [MW 01:30 PM - 03:00 PM]",
    "BUS7361 (Sec 6) - NAA [TR 01:30 PM - 03:00 PM]",
    "BUS7498 (Sec 1) - TBA [F 11:50 AM - 01:20 PM]",
    "BUS7499 (Sec 1) - TBA [A 11:50 AM - 01:20 PM]",
    "ESR7101 (Sec 1) - KB [MW 03:10 PM - 04:40 PM]",
    "ESR7101 (Sec 2) - MSHS [S 03:10 PM - 04:40 PM]",
    "ESR7101 (Sec 2) - MSHS [R 03:10 PM - 04:40 PM]",
    "ESR7101 (Sec 3) - MSHS [TR 04:50 PM - 06:20 PM]",
    "ESR7101 (Sec 4) - USN [MW 10:10 AM - 11:40 AM]",
    "ESR7101 (Sec 5) - USN [SR 11:50 AM - 01:20 PM]",
    "ESR7101 (Sec 6) - KAWSAR [MW 11:50 AM - 01:20 PM]",
    "ESR7101 (Sec 7) - KAWSAR [MW 03:10 PM - 04:40 PM]",
    "ESR7101 (Sec 8) - TBA [S 08:30 AM - 10:00 AM]",
    "ESR7101 (Sec 8) - TBA [R 08:30 AM - 10:00 AM]",
    "ESR7101 (Sec 9) - TBA [R 04:50 PM - 06:20 PM]",
    "ESR7101 (Sec 9) - TBA [T 04:50 PM - 06:20 PM]",
    "FIN7101 (Sec 1) - DSBA [S 10:10 AM - 11:40 AM]",
    "FIN7101 (Sec 1) - DSBA [T 10:10 AM - 11:40 AM]",
    "FIN7101 (Sec 2) - DSBA [T 11:50 AM - 01:20 PM]",
    "FIN7101 (Sec 2) - DSBA [S 11:50 AM - 01:20 PM]",
    "FIN7101 (Sec 3) - LVD [MW 01:30 PM - 03:00 PM]",
    "FIN7101 (Sec 4) - NBR [S 03:10 PM - 04:40 PM]",
    "FIN7101 (Sec 4) - NBR [T 03:10 PM - 04:40 PM]",
    "FIN7101 (Sec 5) - NBR [MW 11:50 AM - 01:20 PM]",
    "FIN7101 (Sec 6) - MMUF [S 08:30 AM - 10:00 AM]",
    "FIN7101 (Sec 6) - MMUF [R 08:30 AM - 10:00 AM]",
    "FIN7101 (Sec 7) - RJ [T 01:30 PM - 03:00 PM]",
    "FIN7101 (Sec 7) - RJ [R 01:30 PM - 03:00 PM]",
    "FIN7101 (Sec 8) - NJAHAN [SR 04:50 PM - 06:20 PM]",
    "FIN7101 (Sec 9) - NJAHAN [MW 01:30 PM - 03:00 PM]",
    "FIN7101 (Sec 10) - MFM [SR 03:10 PM - 04:40 PM]",
    "FIN7101 (Sec 11) - MFM [TR 04:50 PM - 06:20 PM]",
    "FIN7101 (Sec 12) - ZZH [SR 01:30 PM - 03:00 PM]",
    "FIN7101 (Sec 13) - ZZH [MW 04:50 PM - 06:20 PM]",
    "FIN7101 (Sec 14) - MRM [ST 08:30 AM - 10:00 AM]",
    "FIN7201 (Sec 1) - DSBA [MW 11:50 AM - 01:20 PM]",
    "FIN7201 (Sec 2) - LVD [S 01:30 PM - 03:00 PM]",
    "FIN7201 (Sec 2) - LVD [R 01:30 PM - 03:00 PM]",
    "FIN7201 (Sec 3) - NBR [MW 03:10 PM - 04:40 PM]",
    "FIN7201 (Sec 4) - NBR [ST 11:50 AM - 01:20 PM]",
    "FIN7201 (Sec 5) - MMUF [MW 08:30 AM - 10:00 AM]",
    "FIN7201 (Sec 6) - RJ [MW 01:30 PM - 03:00 PM]",
    "FIN7201 (Sec 7) - RJ [MW 03:10 PM - 04:40 PM]",
    "FIN7201 (Sec 8) - NJAHAN [MW 04:50 PM - 06:20 PM]",
    "FIN7201 (Sec 9) - MFM [MW 08:30 AM - 10:00 AM]",
    "FIN7201 (Sec 10) - MFM [M 11:50 AM - 01:20 PM]",
    "FIN7201 (Sec 10) - MFM [W 11:50 AM - 01:20 PM]",
    "FIN7201 (Sec 11) - ZZH [ST 08:30 AM - 10:00 AM]",
    "FIN7201 (Sec 12) - ZZH [SR 10:10 AM - 11:40 AM]",
    "FIN7335 (Sec 1) - MNS [MW 11:50 AM - 01:20 PM]",
    "FIN7335 (Sec 2) - MNS [TR 01:30 PM - 03:00 PM]",
    "FIN7335 (Sec 3) - MMUF [ST 10:10 AM - 11:40 AM]",
    "FIN7335 (Sec 4) - RJ [S 03:10 PM - 04:40 PM]",
    "FIN7335 (Sec 4) - RJ [R 03:10 PM - 04:40 PM]",
    "FIN7350 (Sec 1) - LVD [R 10:10 AM - 11:40 AM]",
    "FIN7350 (Sec 1) - LVD [T 10:10 AM - 11:40 AM]",
    "FIN7380 (Sec 1) - MNS [MW 03:10 PM - 04:40 PM]",
    "FIN7408 (Sec 1) - QSS [MW 08:30 AM - 10:00 AM]",
    "FIN7408 (Sec 2) - NJAHAN [T 03:10 PM - 04:40 PM]",
    "FIN7408 (Sec 2) - NJAHAN [R 03:10 PM - 04:40 PM]",
    "FIN7410 (Sec 1) - QSS [TR 08:30 AM - 10:00 AM]",
    "FIN7425 (Sec 1) - LVD [MW 10:10 AM - 11:40 AM]",
    "FIN7425 (Sec 2) - MRM [ST 10:10 AM - 11:40 AM]",
    "FIN7435 (Sec 1) - TAC [ST 01:30 PM - 03:00 PM]",
    "FIN7435 (Sec 2) - DSBA [MW 10:10 AM - 11:40 AM]",
    "FIN7465 (Sec 1) - TAC [MW 01:30 PM - 03:00 PM]",
    "FIN7465 (Sec 2) - QSS [TR 10:10 AM - 11:40 AM]",
    "FIN7475 (Sec 1) - MMUF [MW 11:50 AM - 01:20 PM]",
    "HRM7301 (Sec 1) - MARS [TR 10:10 AM - 11:40 AM]",
    "HRM7301 (Sec 2) - MARS [MW 11:50 AM - 01:20 PM]",
    "HRM7301 (Sec 3) - MARS [MW 03:10 PM - 04:40 PM]",
    "HRM7301 (Sec 4) - ADAS [S 08:30 AM - 10:00 AM]",
    "HRM7301 (Sec 4) - ADAS [R 08:30 AM - 10:00 AM]",
    "HRM7301 (Sec 5) - SHARNA [MW 03:10 PM - 04:40 PM]",
    "HRM7301 (Sec 6) - SHARNA [MW 04:50 PM - 06:20 PM]",
    "HRM7301 (Sec 7) - FARIN [MW 08:30 AM - 10:00 AM]",
    "HRM7411 (Sec 1) - RUA [MW 11:50 AM - 01:20 PM]",
    "HRM7411 (Sec 2) - TPE [ST 11:50 AM - 01:20 PM]",
    "HRM7412 (Sec 1) - LZ [MW 10:10 AM - 11:40 AM]",
    "HRM7412 (Sec 2) - TPE [MW 11:50 AM - 01:20 PM]",
    "HRM7413 (Sec 1) - RUA [MW 10:10 AM - 11:40 AM]",
    "HRM7415 (Sec 1) - LZ [ST 11:50 AM - 01:20 PM]",
    "HRM7415 (Sec 2) - LZ [MW 11:50 AM - 01:20 PM]",
    "HRM7416 (Sec 1) - SVA [SR 01:30 PM - 03:00 PM]",
    "HRM7417 (Sec 1) - ADAS [MW 10:10 AM - 11:40 AM]",
    "HRM7418 (Sec 1) - LZ [ST 10:10 AM - 11:40 AM]",
    "HRM7421 (Sec 1) - SVA [ST 03:10 PM - 04:40 PM]",
    "HRM7424 (Sec 1) - ADAS [ST 11:50 AM - 01:20 PM]",
    "ITB7301 (Sec 1) - JU [MW 01:30 PM - 03:00 PM]",
    "ITB7301 (Sec 2) - MSHS [MW 08:30 AM - 10:00 AM]",
    "ITB7301 (Sec 3) - TNI [TR 01:30 PM - 03:00 PM]",
    "ITB7301 (Sec 4) - TNI [SR 03:10 PM - 04:40 PM]",
    "ITB7301 (Sec 5) - TNI [TR 04:50 PM - 06:20 PM]",
    "ITB7301 (Sec 6) - JMA [SR 01:30 PM - 03:00 PM]",
    "ITB7301 (Sec 7) - JMA [TR 03:10 PM - 04:40 PM]",
    "ITB7453 (Sec 1) - TNI [MW 03:10 PM - 04:40 PM]",
    "ITB7454 (Sec 1) - JU [MW 11:50 AM - 01:20 PM]",
    "MGT7101 (Sec 1) - MSHS [MW 10:10 AM - 11:40 AM]",
    "MGT7101 (Sec 2) - USN [SR 10:10 AM - 11:40 AM]",
    "MGT7101 (Sec 3) - USN [TR 03:10 PM - 04:40 PM]",
    "MGT7101 (Sec 4) - KAWSAR [SR 01:30 PM - 03:00 PM]",
    "MGT7101 (Sec 5) - KAWSAR [TR 04:50 PM - 06:20 PM]",
    "MGT7101 (Sec 6) - SHARNA [SR 01:30 PM - 03:00 PM]",
    "MGT7101 (Sec 7) - SHARNA [TR 03:10 PM - 04:40 PM]",
    "MGT7101 (Sec 8) - TBA [R 03:10 PM - 04:40 PM]",
    "MGT7101 (Sec 8) - TBA [T 03:10 PM - 04:40 PM]",
    "MGT7101 (Sec 9) - TBA [S 04:50 PM - 06:20 PM]",
    "MGT7101 (Sec 9) - TBA [R 04:50 PM - 06:20 PM]",
    "MGT7101 (Sec 10) - TBA [R 03:10 PM - 04:40 PM]",
    "MGT7101 (Sec 10) - TBA [T 03:10 PM - 04:40 PM]",
    "MGT7101 (Sec 11) - TBA [S 04:50 PM - 06:20 PM]",
    "MGT7101 (Sec 11) - TBA [R 04:50 PM - 06:20 PM]",
    "MGT7101 (Sec 12) - NNABI [ST 03:10 PM - 04:40 PM]",
    "MGT7101 (Sec 13) - NNABI [ST 04:50 PM - 06:20 PM]",
    "MGT7251 (Sec 1) - FF [ST 01:30 PM - 03:00 PM]",
    "MGT7251 (Sec 2) - SVA [MW 11:50 AM - 01:20 PM]",
    "MGT7251 (Sec 3) - SVA [MW 03:10 PM - 04:40 PM]",
    "MGT7251 (Sec 4) - TPE [TR 01:30 PM - 03:00 PM]",
    "MGT7251 (Sec 5) - ADAS [MW 08:30 AM - 10:00 AM]",
    "MGT7251 (Sec 6) - TBA [S 08:30 AM - 10:00 AM]",
    "MGT7251 (Sec 6) - TBA [R 08:30 AM - 10:00 AM]",
    "MGT7251 (Sec 7) - TBA [MW 04:50 PM - 06:20 PM]",
    "MGT7251 (Sec 8) - TBA [T 08:30 AM - 10:00 AM]",
    "MGT7251 (Sec 8) - TBA [R 08:30 AM - 10:00 AM]",
    "MGT7251 (Sec 9) - TBA [MW 04:50 PM - 06:20 PM]",
    "MGT7251 (Sec 10) - MMHN [ST 03:10 PM - 04:40 PM]",
    "MGT7251 (Sec 11) - MMHN [ST 04:50 PM - 06:20 PM]",
    "MGT7338 (Sec 1) - DMARIF [ST 10:10 AM - 11:40 AM]",
    "MGT7338 (Sec 2) - DMARIF [MW 03:10 PM - 04:40 PM]",
    "MGT7338 (Sec 3) - SAM [ST 01:30 PM - 03:00 PM]",
    "MGT7338 (Sec 4) - ASIFSAMI [SR 08:30 AM - 10:00 AM]",
    "MGT7338 (Sec 5) - ASIFSAMI [T 10:10 AM - 11:40 AM]",
    "MGT7338 (Sec 5) - ASIFSAMI [R 10:10 AM - 11:40 AM]",
    "MGT7338 (Sec 6) - AHNAF [TR 03:10 PM - 04:40 PM]",
    "MGT7338 (Sec 7) - AHNAF [TR 04:50 PM - 06:20 PM]",
    "MGT7480 (Sec 1) - JU [TR 10:10 AM - 11:40 AM]",
    "MGT7480 (Sec 2) - JU [TR 01:30 PM - 03:00 PM]",
    "MGT7480 (Sec 3) - FF [MW 11:50 AM - 01:20 PM]",
    "MGT7480 (Sec 4) - FF [MW 01:30 PM - 03:00 PM]",
    "MGT7480 (Sec 5) - RUA [SR 10:10 AM - 11:40 AM]",
    "MGT7480 (Sec 6) - MSIF [ST 04:50 PM - 06:20 PM]",
    "MIS7101 (Sec 1) - MARN [T 01:30 PM - 03:00 PM]",
    "MIS7101 (Sec 1) - MARN [R 01:30 PM - 03:00 PM]",
    "MIS7101 (Sec 2) - BHE [W 11:50 AM - 01:20 PM]",
    "MIS7101 (Sec 2) - BHE [M 11:50 AM - 01:20 PM]",
    "MIS7101 (Sec 3) - BHE [M 01:30 PM - 03:00 PM]",
    "MIS7101 (Sec 3) - BHE [W 01:30 PM - 03:09 PM]",
    "MIS7101 (Sec 4) - MUNIRA [R 04:50 PM - 06:20 PM]",
    "MIS7101 (Sec 4) - MUNIRA [S 04:50 PM - 06:20 PM]",
    "MIS7101 (Sec 5) - TBA [T 01:30 PM - 03:00 PM]",
    "MIS7101 (Sec 5) - TBA [R 01:30 PM - 03:00 PM]",
    "MIS7101 (Sec 6) - TBA [R 04:50 PM - 06:20 PM]",
    "MIS7101 (Sec 6) - TBA [S 04:50 PM - 06:20 PM]",
    "MIS7101 (Sec 7) - TBA [M 04:50 PM - 06:20 PM]",
    "MIS7101 (Sec 7) - TBA [W 04:50 PM - 06:20 PM]",
    "MIS7101 (Sec 8) - TBA [S 10:10 AM - 11:40 AM]",
    "MIS7101 (Sec 8) - TBA [R 10:10 AM - 11:40 AM]",
    "MIS7101 (Sec 9) - TBA [R 11:50 AM - 01:20 PM]",
    "MIS7101 (Sec 9) - TBA [S 11:50 AM - 01:20 PM]",
    "MIS7101 (Sec 10) - TBA [T 08:30 AM - 10:00 AM]",
    "MIS7101 (Sec 10) - TBA [S 08:30 AM - 10:00 AM]",
    "MIS7101 (Sec 11) - TBA [W 04:50 PM - 06:20 PM]",
    "MIS7101 (Sec 11) - TBA [M 04:50 PM - 06:20 PM]",
    "MIS7101 (Sec 12) - MDARN [M 03:10 PM - 04:40 PM]",
    "MIS7101 (Sec 12) - MDARN [W 03:10 PM - 04:40 PM]",
    "MIS7101 (Sec 13) - MDARN [M 04:50 PM - 06:20 PM]",
    "MIS7101 (Sec 13) - MDARN [W 04:50 PM - 06:20 PM]",
    "MIS7101 (Sec 14) - DNJN [R 03:10 PM - 04:40 PM]",
    "MIS7101 (Sec 14) - DNJN [S 03:10 PM - 04:40 PM]",
    "MIS7101 (Sec 15) - DNJN [S 04:50 PM - 06:20 PM]",
    "MIS7101 (Sec 15) - DNJN [R 04:50 PM - 06:20 PM]",
    "MIS7101 (Sec 16) - ANMDS [T 03:00 PM - 04:20 PM]",
    "MIS7101 (Sec 16) - ANMDS [S 03:10 PM - 04:40 PM]",
    "MIS7101 (Sec 17) - ANMDS [S 04:50 PM - 06:20 PM]",
    "MIS7101 (Sec 17) - ANMDS [T 04:50 PM - 06:20 PM]",
    "MIS7305 (Sec 1) - ASM [S 10:10 AM - 11:40 AM]",
    "MIS7305 (Sec 1) - ASM [R 10:10 AM - 11:40 AM]",
    "MIS7305 (Sec 2) - MMRN [W 01:30 PM - 03:00 PM]",
    "MIS7305 (Sec 2) - MMRN [M 01:30 PM - 03:00 PM]",
    "MIS7305 (Sec 3) - MARN [M 10:10 AM - 11:40 AM]",
    "MIS7305 (Sec 3) - MARN [W 10:10 AM - 11:40 AM]",
    "MIS7305 (Sec 4) - MARN [W 01:30 PM - 03:00 PM]",
    "MIS7305 (Sec 4) - MARN [M 01:30 PM - 03:00 PM]",
    "MIS7305 (Sec 5) - BHE [S 11:50 AM - 01:20 PM]",
    "MIS7305 (Sec 5) - BHE [T 11:50 AM - 01:20 PM]",
    "MIS7305 (Sec 6) - BHE [R 01:30 PM - 03:00 PM]",
    "MIS7305 (Sec 6) - BHE [T 01:30 PM - 03:00 PM]",
    "MIS7305 (Sec 7) - MUNIRA [M 03:10 PM - 04:40 PM]",
    "MIS7305 (Sec 7) - MUNIRA [W 03:10 PM - 04:40 PM]",
    "MIS7305 (Sec 8) - MUNIRA [W 04:50 PM - 06:20 PM]",
    "MIS7305 (Sec 8) - MUNIRA [M 04:50 PM - 06:20 PM]",
    "MIS7305 (Sec 9) - DMAHM [M 03:10 PM - 04:40 PM]",
    "MIS7305 (Sec 9) - DMAHM [W 03:10 PM - 04:40 PM]",
    "MIS7305 (Sec 10) - DMAHM [W 04:50 PM - 06:20 PM]",
    "MIS7305 (Sec 10) - DMAHM [M 04:50 PM - 06:20 PM]",
    "MIS7401 (Sec 1) - MMRN [MW 10:10 AM - 11:40 AM]",
    "MIS7402 (Sec 1) - ASM [SR 01:30 PM - 03:00 PM]",
    "MIS7404 (Sec 1) - MMRN [ST 03:10 PM - 04:40 PM]",
    "MIS7406 (Sec 1) - MUNIRA [T 03:10 PM - 04:40 PM]",
    "MIS7406 (Sec 1) - MUNIRA [R 03:10 PM - 04:40 PM]",
    "MIS7415 (Sec 1) - ASM [MW 03:10 PM - 04:40 PM]",
    "MIS7421 (Sec 1) - MARN [ST 10:10 AM - 11:40 AM]",
    "MIS7426 (Sec 1) - TBA [ST 11:50 AM - 01:20 PM]",
    "MKT7101 (Sec 1) - SAM [ST 10:10 AM - 11:40 AM]",
    "MKT7101 (Sec 2) - MHZ [MW 11:50 AM - 01:20 PM]",
    "MKT7101 (Sec 3) - SAMEET [SR 01:30 PM - 03:00 PM]",
    "MKT7101 (Sec 4) - SAMEET [TR 04:50 PM - 06:20 PM]",
    "MKT7101 (Sec 5) - SRMALIHA [T 03:10 PM - 04:40 PM]",
    "MKT7101 (Sec 5) - SRMALIHA [R 03:10 PM - 04:40 PM]",
    "MKT7101 (Sec 6) - SRMALIHA [R 04:50 PM - 06:20 PM]",
    "MKT7101 (Sec 6) - SRMALIHA [S 04:50 PM - 06:20 PM]",
    "MKT7101 (Sec 7) - TBA [T 03:10 PM - 04:40 PM]",
    "MKT7101 (Sec 7) - TBA [R 03:10 PM - 04:40 PM]",
    "MKT7101 (Sec 8) - TBA [S 04:50 PM - 06:20 PM]",
    "MKT7101 (Sec 8) - TBA [R 04:50 PM - 06:20 PM]",
    "MKT7101 (Sec 9) - TBA [T 03:10 PM - 04:40 PM]",
    "MKT7101 (Sec 9) - TBA [R 03:10 PM - 04:40 PM]",
    "MKT7101 (Sec 10) - TBA [R 04:50 PM - 06:20 PM]",
    "MKT7101 (Sec 10) - TBA [S 04:50 PM - 06:20 PM]",
    "MKT7101 (Sec 11) - PNS [MW 04:50 PM - 06:20 PM]",
    "MKT7101 (Sec 12) - DMAN [SR 10:10 AM - 11:40 AM]",
    "MKT7201 (Sec 1) - SAT [MW 01:30 PM - 03:00 PM]",
    "MKT7201 (Sec 2) - SAMEET [MW 01:30 PM - 03:00 PM]",
    "MKT7201 (Sec 3) - SAMEET [MW 04:50 PM - 06:20 PM]",
    "MKT7201 (Sec 4) - SRMALIHA [MW 03:10 PM - 04:40 PM]",
    "MKT7201 (Sec 5) - SRMALIHA [MW 04:50 PM - 06:20 PM]",
    "MKT7201 (Sec 6) - TBA [T 08:30 AM - 10:00 AM]",
    "MKT7201 (Sec 6) - TBA [R 08:30 AM - 10:00 AM]",
    "MKT7201 (Sec 7) - TBA [MW 04:50 PM - 06:20 PM]",
    "MKT7201 (Sec 8) - TBA [S 08:30 AM - 10:00 AM]",
    "MKT7201 (Sec 8) - TBA [R 08:30 AM - 10:00 AM]",
    "MKT7201 (Sec 9) - TBA [MW 04:50 PM - 06:20 PM]",
    "MKT7201 (Sec 10) - DMHF [MW 04:50 PM - 06:20 PM]",
    "MKT7401 (Sec 1) - MHZ [SR 08:30 AM - 10:00 AM]",
    "MKT7401 (Sec 2) - MHZ [MW 08:30 AM - 10:00 AM]",
    "MKT7402 (Sec 1) - MAH [T 01:30 PM - 03:00 PM]",
    "MKT7402 (Sec 1) - MAH [R 01:30 PM - 03:00 PM]",
    "MKT7402 (Sec 2) - MAH [TR 04:50 PM - 06:20 PM]",
    "MKT7404 (Sec 1) - FZK [SR 01:30 PM - 03:00 PM]",
    "MKT7404 (Sec 2) - DMHF [MW 03:10 PM - 04:40 PM]",
    "MKT7408 (Sec 1) - TBA [T 04:50 PM - 06:20 PM]",
    "MKT7408 (Sec 1) - TBA [R 04:50 PM - 06:20 PM]",
    "MKT7410 (Sec 1) - MFF [S 10:10 AM - 11:40 AM]",
    "MKT7410 (Sec 1) - MFF [R 10:10 AM - 11:40 AM]",
    "MKT7410 (Sec 2) - MFF [T 01:30 PM - 03:00 PM]",
    "MKT7410 (Sec 2) - MFF [S 01:30 PM - 03:00 PM]",
    "MKT7412 (Sec 1) - SAT [MW 10:10 AM - 11:40 AM]",
    "MKT7412 (Sec 2) - FZK [TR 04:50 PM - 06:20 PM]",
    "MKT7414 (Sec 1) - MFF [MW 01:30 PM - 03:00 PM]",
    "MKT7414 (Sec 2) - DMAN [SR 08:30 AM - 10:00 AM]",
    "MKT7416 (Sec 1) - MAH [MW 03:10 PM - 04:40 PM]",
    "MKT7416 (Sec 2) - MHZ [R 10:10 AM - 11:40 AM]",
    "MKT7416 (Sec 2) - MHZ [T 10:10 AM - 11:40 AM]",
    "MKT7418 (Sec 1) - MAH [MW 11:50 AM - 01:20 PM]",
    "MKT7424 (Sec 1) - PNS [MW 03:10 PM - 04:40 PM]",
    "MKT7430 (Sec 1) - SAT [ST 11:50 AM - 01:20 PM]",
    "PHRM101 (Sec 1) - NGST [S 10:10 AM - 11:25 AM]",
    "PHRM101 (Sec 1) - NGST [T 10:10 AM - 11:25 AM]",
    "PHRM101 (Sec 2) - NGST [T 11:35 AM - 12:50 PM]",
    "PHRM101 (Sec 2) - NGST [S 11:35 AM - 12:50 PM]",
    "PHRM101 (Sec 3) - SUSMITA [S 01:00 PM - 02:15 PM]",
    "PHRM101 (Sec 3) - SUSMITA [T 01:00 PM - 02:15 PM]",
    "PHRM101-L (Sec 1) - MNR [M 11:35 AM - 12:50 PM]",
    "PHRM101-L (Sec 2) - FKH [M 01:00 PM - 02:15 PM]",
    "PHRM101-L (Sec 3) - NN [M 10:10 AM - 11:25 AM]",
    "PHRM101-L (Sec 4) - MNR [W 11:35 AM - 12:50 PM]",
    "PHRM101-L (Sec 5) - ABIDA [W 01:00 PM - 02:15 PM]",
    "PHRM102 (Sec 1) - FR [S 01:00 PM - 02:15 PM]",
    "PHRM102 (Sec 1) - FR [T 01:00 PM - 02:15 PM]",
    "PHRM102 (Sec 2) - NN [S 10:10 AM - 11:25 AM]",
    "PHRM102 (Sec 2) - NN [T 10:10 AM - 11:25 AM]",
    "PHRM102 (Sec 3) - NN [S 11:35 AM - 12:50 PM]",
    "PHRM102 (Sec 3) - NN [T 11:35 AM - 12:50 PM]",
    "PHRM103 (Sec 1) - ZISLAM [M 10:10 AM - 11:25 AM]",
    "PHRM103 (Sec 1) - ZISLAM [W 10:10 AM - 11:25 AM]",
    "PHRM103 (Sec 2) - ZISLAM [M 11:35 AM - 12:50 PM]",
    "PHRM103 (Sec 2) - ZISLAM [W 11:35 AM - 12:50 PM]",
    "PHRM103 (Sec 3) - DEEA [M 01:00 PM - 02:15 PM]",
    "PHRM103 (Sec 3) - DEEA [W 01:00 PM - 02:15 PM]",
    "PHRM103-L (Sec 1) - ZISLAM [S 11:35 AM - 12:50 PM]",
    "PHRM103-L (Sec 2) - DEEA [S 01:00 PM - 02:15 PM]",
    "PHRM103-L (Sec 3) - ZISLAM [S 10:10 AM - 11:25 AM]",
    "PHRM103-L (Sec 4) - DEEA [T 11:35 AM - 12:50 PM]",
    "PHRM103-L (Sec 5) - RG [T 01:00 PM - 02:15 PM]",
    "PHRM201 (Sec 1) - RG [S 11:35 AM - 12:50 PM]",
    "PHRM201 (Sec 1) - RG [W 11:35 AM - 12:50 PM]",
    "PHRM201 (Sec 2) - RG [S 01:00 PM - 02:15 PM]",
    "PHRM201 (Sec 2) - RG [W 01:00 PM - 02:15 PM]",
    "PHRM201 (Sec 3) - DSAI [S 02:25 PM - 03:40 PM]",
    "PHRM201 (Sec 3) - DSAI [W 02:25 PM - 03:40 PM]",
    "PHRM201-L (Sec 1) - DSAI [S 01:00 PM - 02:15 PM]",
    "PHRM201-L (Sec 2) - TBA [W 03:50 PM - 05:05 PM]",
    "PHRM201-L (Sec 3) - DSAI [S 11:35 AM - 12:50 PM]",
    "PHRM201-L (Sec 4) - JOYA [W 11:35 AM - 12:50 PM]",
    "PHRM201-L (Sec 6) - TBA [W 02:25 PM - 03:40 PM]",
    "PHRM202 (Sec 1) - ANWAR [M 01:00 PM - 02:15 PM]",
    "PHRM202 (Sec 1) - ANWAR [W 01:00 PM - 02:15 PM]",
    "PHRM202 (Sec 2) - DARI [M 10:10 AM - 11:25 AM]",
    "PHRM202 (Sec 2) - DARI [W 10:10 AM - 11:25 AM]",
    "PHRM202 (Sec 3) - DARI [M 11:35 AM - 12:50 PM]",
    "PHRM202 (Sec 3) - DARI [W 11:35 AM - 12:50 PM]",
    "PHRM203 (Sec 1) - DSAI [M 10:10 AM - 11:25 AM]",
    "PHRM203 (Sec 1) - DSAI [W 10:10 AM - 11:25 AM]",
    "PHRM203 (Sec 2) - DSAI [M 11:35 AM - 12:50 PM]",
    "PHRM203 (Sec 2) - DSAI [W 11:35 AM - 12:50 PM]",
    "PHRM203 (Sec 3) - RIPA [M 01:00 PM - 02:15 PM]",
    "PHRM203 (Sec 3) - RIPA [W 01:00 PM - 02:15 PM]",
    "PHRM203-L (Sec 1) - DSAI [S 10:10 AM - 11:25 AM]",
    "PHRM203-L (Sec 2) - SUSMITA [S 11:35 AM - 12:50 PM]",
    "PHRM203-L (Sec 3) - NN [S 01:00 PM - 02:15 PM]",
    "PHRM203-L (Sec 4) - SUSMITA [S 02:25 PM - 03:40 PM]",
    "PHRM203-L (Sec 5) - TBA [S 03:50 PM - 05:05 PM]",
    "PHRM204 (Sec 1) - JOYA [S 02:25 PM - 03:40 PM]",
    "PHRM204 (Sec 1) - JOYA [W 02:25 PM - 03:40 PM]",
    "PHRM204 (Sec 2) - MAHMUDU L [S 11:35 AM - 12:50 PM]",
    "PHRM204 (Sec 2) - MAHMUDU L [W 11:35 AM - 12:50 PM]",
    "PHRM204 (Sec 3) - MAHMUDU L [S 01:00 PM - 02:15 PM]",
    "PHRM204 (Sec 3) - MAHMUDU L [W 01:00 PM - 02:15 PM]",
    "PHRM205 (Sec 1) - NGST [M 11:35 AM - 12:50 PM]",
    "PHRM205 (Sec 1) - NGST [R 11:35 AM - 12:50 PM]",
    "PHRM205 (Sec 2) - RG [M 01:00 PM - 02:15 PM]",
    "PHRM205 (Sec 2) - RG [R 01:00 PM - 02:15 PM]",
    "PHRM205 (Sec 3) - RG [M 02:25 PM - 03:40 PM]",
    "PHRM205 (Sec 3) - RG [R 02:25 PM - 03:40 PM]",
    "PHRM205-L (Sec 2) - FARUK [S 03:50 PM - 05:05 PM]",
    "PHRM205-L (Sec 3) - SNR [M 11:35 AM - 12:50 PM]",
    "PHRM205-L (Sec 4) - NN [R 11:35 AM - 12:50 PM]",
    "PHRM205-L (Sec 5) - NGST [R 01:00 PM - 02:15 PM]",
    "PHRM205-L (Sec 6) - ANIK [R 02:25 PM - 03:40 PM]",
    "PHRM206 (Sec 1) - ANWAR [T 11:35 AM - 12:50 PM]",
    "PHRM206 (Sec 1) - ANWAR [R 11:35 AM - 12:50 PM]",
    "PHRM206 (Sec 3) - ANWAR [M 03:50 PM - 05:05 PM]",
    "PHRM206 (Sec 3) - ANWAR [R 03:50 PM - 05:05 PM]",
    "PHRM206-L (Sec 1) - ANWAR [M 02:25 PM - 03:40 PM]",
    "PHRM206-L (Sec 2) - ABIDA [M 10:10 AM - 11:25 AM]",
    "PHRM206-L (Sec 3) - FKH [T 01:00 PM - 02:15 PM]",
    "PHRM206-L (Sec 4) - FKH [T 10:10 AM - 11:25 AM]",
    "PHRM206-L (Sec 5) - NN [T 01:00 PM - 02:15 PM]",
    "PHRM207 (Sec 1) - NN [M 11:35 AM - 12:50 PM]",
    "PHRM207 (Sec 1) - NN [W 11:35 AM - 12:50 PM]",
    "PHRM207 (Sec 2) - ZISLAM [M 01:00 PM - 02:15 PM]",
    "PHRM207 (Sec 2) - ZISLAM [W 01:00 PM - 02:15 PM]",
    "PHRM207 (Sec 3) - NGST [M 10:10 AM - 11:25 AM]",
    "PHRM207 (Sec 3) - NGST [W 10:10 AM - 11:25 AM]",
    "PHRM207-L (Sec 1) - KAST [S 10:10 AM - 11:25 AM]",
    "PHRM207-L (Sec 2) - KAST [S 11:35 AM - 12:50 PM]",
    "PHRM207-L (Sec 3) - JOYA [S 01:00 PM - 02:15 PM]",
    "PHRM207-L (Sec 4) - NN [W 10:10 AM - 11:25 AM]",
    "PHRM207-L (Sec 5) - NGST [W 11:35 AM - 12:50 PM]",
    "PHRM208 (Sec 1) - JOYA [T 10:10 AM - 11:25 AM]",
    "PHRM208 (Sec 1) - JOYA [R 10:10 AM - 11:25 AM]",
    "PHRM208 (Sec 2) - JOYA [T 11:35 AM - 12:50 PM]",
    "PHRM208 (Sec 2) - JOYA [R 11:35 AM - 12:50 PM]",
    "PHRM208 (Sec 3) - DRJA [T 01:00 PM - 02:15 PM]",
    "PHRM208 (Sec 3) - DRJA [R 01:00 PM - 02:15 PM]",
    "PHRM208-L (Sec 1) - DRJA [M 10:10 AM - 11:25 AM]",
    "PHRM208-L (Sec 2) - DRJA [M 11:35 AM - 12:50 PM]",
    "PHRM208-L (Sec 3) - DRJA [M 01:00 PM - 02:15 PM]",
    "PHRM208-L (Sec 4) - NZH [W 03:50 PM - 05:05 PM]",
    "PHRM208-L (Sec 6) - NGST [W 01:00 PM - 02:15 PM]",
    "PHRM209 (Sec 1) - RIPA [T 08:45 AM - 10:00 AM]",
    "PHRM209 (Sec 1) - RIPA [R 08:45 AM - 10:00 AM]",
    "PHRM209 (Sec 2) - JOYA [R 08:45 AM - 10:00 AM]",
    "PHRM209 (Sec 2) - JOYA [M 11:35 AM - 12:50 PM]",
    "PHRM209 (Sec 3) - TBA [S 08:45 AM - 10:00 AM]",
    "PHRM209 (Sec 3) - TBA [R 08:45 AM - 10:00 AM]",
    "PHRM210 (Sec 1) - NZH [T 11:35 AM - 12:50 PM]",
    "PHRM210 (Sec 1) - NZH [R 11:35 AM - 12:50 PM]",
    "PHRM210 (Sec 2) - DEEA [T 01:00 PM - 02:15 PM]",
    "PHRM210 (Sec 2) - DEEA [R 01:00 PM - 02:15 PM]",
    "PHRM210 (Sec 3) - ZISLAM [T 08:45 AM - 10:00 AM]",
    "PHRM210 (Sec 3) - ZISLAM [S 02:25 PM - 03:40 PM]",
    "PHRM210-L (Sec 1) - DEEA [T 10:10 AM - 11:25 AM]",
    "PHRM210-L (Sec 2) - NGST [T 01:00 PM - 02:15 PM]",
    "PHRM210-L (Sec 4) - NGST [R 10:10 AM - 11:25 AM]",
    "PHRM210-L (Sec 5) - NZH [R 01:00 PM - 02:15 PM]",
    "PHRM210-L (Sec 6) - NZH [R 02:25 PM - 03:40 PM]",
    "PHRM211 (Sec 1) - RIPA [M 02:25 PM - 03:40 PM]",
    "PHRM211 (Sec 1) - RIPA [R 02:25 PM - 03:40 PM]",
    "PHRM211 (Sec 2) - RIPA [M 11:35 AM - 12:50 PM]",
    "PHRM211 (Sec 2) - RIPA [R 11:35 AM - 12:50 PM]",
    "PHRM211 (Sec 3) - SUSMITA [M 01:00 PM - 02:15 PM]",
    "PHRM211 (Sec 3) - SUSMITA [R 01:00 PM - 02:15 PM]",
    "PHRM301 (Sec 1) - DRJA [S 10:10 AM - 11:25 AM]",
    "PHRM301 (Sec 1) - DRJA [W 10:10 AM - 11:25 AM]",
    "PHRM301 (Sec 3) - DRJA [S 01:00 PM - 02:15 PM]",
    "PHRM301 (Sec 3) - DRJA [W 01:00 PM - 02:15 PM]",
    "PHRM302 (Sec 1) - ANIK [M 01:00 PM - 02:15 PM]",
    "PHRM302 (Sec 1) - ANIK [R 01:00 PM - 02:15 PM]",
    "PHRM302 (Sec 3) - TBA [M 10:10 AM - 11:25 AM]",
    "PHRM302 (Sec 3) - TBA [R 10:10 AM - 11:25 AM]",
    "PHRM303 (Sec 1) - DEEA [S 11:35 AM - 12:50 PM]",
    "PHRM303 (Sec 1) - DEEA [W 11:35 AM - 12:50 PM]",
    "PHRM303 (Sec 2) - TBA [S 02:25 PM - 03:40 PM]",
    "PHRM303 (Sec 2) - TBA [W 02:25 PM - 03:40 PM]",
    "PHRM303 (Sec 3) - DEEA [S 10:10 AM - 11:25 AM]",
    "PHRM303 (Sec 3) - DEEA [W 10:10 AM - 11:25 AM]",
    "PHRM304 (Sec 1) - FKH [T 08:45 AM - 10:00 AM]",
    "PHRM304 (Sec 1) - FKH [R 08:45 AM - 10:00 AM]",
    "PHRM304 (Sec 3) - FKH [S 11:35 AM - 12:50 PM]",
    "PHRM304 (Sec 3) - FKH [T 11:35 AM - 12:50 PM]",
    "PHRM304-L (Sec 1) - MNR [R 11:35 AM - 12:50 PM]",
    "PHRM304-L (Sec 2) - FARUK [R 01:00 PM - 02:15 PM]",
    "PHRM304-L (Sec 3) - NN [R 10:10 AM - 11:25 AM]",
    "PHRM304-L (Sec 4) - RG [M 10:10 AM - 11:25 AM]",
    "PHRM305 (Sec 1) - ANWAR [S 01:00 PM - 02:15 PM]",
    "PHRM305 (Sec 1) - ANWAR [T 01:00 PM - 02:15 PM]",
    "PHRM305 (Sec 2) - FARUK [S 02:25 PM - 03:40 PM]",
    "PHRM305 (Sec 2) - FARUK [R 02:25 PM - 03:40 PM]",
    "PHRM305 (Sec 3) - FARUK [S 11:35 AM - 12:50 PM]",
    "PHRM305 (Sec 3) - FARUK [W 11:35 AM - 12:50 PM]",
    "PHRM305-L (Sec 1) - DARI [S 10:10 AM - 11:25 AM]",
    "PHRM305-L (Sec 2) - TBA [T 03:50 PM - 05:05 PM]",
    "PHRM305-L (Sec 3) - DARI [T 10:10 AM - 11:25 AM]",
    "PHRM305-L (Sec 4) - RG [T 11:35 AM - 12:50 PM]",
    "PHRM306 (Sec 1) - MNR [S 02:25 PM - 03:40 PM]",
    "PHRM306 (Sec 1) - MNR [R 02:25 PM - 03:40 PM]",
    "PHRM306 (Sec 2) - NZH [S 01:00 PM - 02:15 PM]",
    "PHRM306 (Sec 2) - NZH [T 01:00 PM - 02:15 PM]",
    "PHRM306 (Sec 3) - MNR [M 10:10 AM - 11:25 AM]",
    "PHRM306 (Sec 3) - MNR [R 10:10 AM - 11:25 AM]",
    "PHRM306-L (Sec 1) - TBA [S 10:10 AM - 11:25 AM]",
    "PHRM306-L (Sec 2) - TBA [S 11:35 AM - 12:50 PM]",
    "PHRM306-L (Sec 3) - TBA [T 02:25 PM - 03:40 PM]",
    "PHRM306-L (Sec 4) - ZISLAM [T 11:35 AM - 12:50 PM]",
    "PHRM307 (Sec 1) - MAHMUDU L [M 02:25 PM - 03:40 PM]",
    "PHRM307 (Sec 1) - MAHMUDU L [W 02:25 PM - 03:40 PM]",
    "PHRM307 (Sec 2) - TBA [M 03:50 PM - 05:05 PM]",
    "PHRM307 (Sec 2) - TBA [W 03:50 PM - 05:05 PM]",
    "PHRM307 (Sec 3) - JOYA [M 08:45 AM - 10:00 AM]",
    "PHRM307 (Sec 3) - JOYA [W 10:10 AM - 11:25 AM]",
    "PHRM308 (Sec 1) - KAST [M 03:50 PM - 05:05 PM]",
    "PHRM308 (Sec 1) - KAST [W 03:50 PM - 05:05 PM]",
    "PHRM308 (Sec 2) - KAST [M 02:25 PM - 03:40 PM]",
    "PHRM308 (Sec 2) - KAST [W 02:25 PM - 03:40 PM]",
    "PHRM308 (Sec 3) - RG [S 08:45 AM - 10:00 AM]",
    "PHRM308 (Sec 3) - RG [W 08:45 AM - 10:00 AM]",
    "PHRM308-L (Sec 2) - FARUK [M 01:00 PM - 02:15 PM]",
    "PHRM308-L (Sec 3) - SUSMITA [W 11:35 AM - 12:50 PM]",
    "PHRM308-L (Sec 4) - FARUK [W 01:00 PM - 02:15 PM]",
    "PHRM308-L (Sec 6) - NGST [T 08:45 AM - 10:00 AM]",
    "PHRM309 (Sec 1) - ABIDA [M 11:35 AM - 12:50 PM]",
    "PHRM309 (Sec 1) - ABIDA [R 11:35 AM - 12:50 PM]",
    "PHRM309 (Sec 2) - RIPA [S 03:50 PM - 05:05 PM]",
    "PHRM309 (Sec 2) - RIPA [R 03:50 PM - 05:05 PM]",
    "PHRM309 (Sec 3) - ABIDA [T 10:10 AM - 11:25 AM]",
    "PHRM309 (Sec 3) - ABIDA [R 01:00 PM - 02:15 PM]",
    "PHRM309-L (Sec 1) - DSAI [R 10:10 AM - 11:25 AM]",
    "PHRM309-L (Sec 2) - DSAI [R 01:00 PM - 02:15 PM]",
    "PHRM309-L (Sec 3) - FR [W 01:00 PM - 02:15 PM]",
    "PHRM309-L (Sec 4) - RIPA [W 10:10 AM - 11:25 AM]",
    "PHRM310 (Sec 1) - FKH [R 11:35 AM - 12:50 PM]",
    "PHRM310 (Sec 1) - FKH [M 02:25 PM - 03:40 PM]",
    "PHRM310 (Sec 2) - FKH [M 10:10 AM - 11:25 AM]",
    "PHRM310 (Sec 2) - FKH [R 10:10 AM - 11:25 AM]",
    "PHRM311 (Sec 1) - DEEA [S 03:50 PM - 05:05 PM]",
    "PHRM311 (Sec 1) - DEEA [R 03:50 PM - 05:05 PM]",
    "PHRM311 (Sec 2) - TBA [T 08:45 AM - 10:00 AM]",
    "PHRM311 (Sec 2) - TBA [R 08:45 AM - 10:00 AM]",
    "PHRM312 (Sec 1) - NZH [S 02:25 PM - 03:40 PM]",
    "PHRM312 (Sec 1) - NZH [W 02:25 PM - 03:40 PM]",
    "PHRM312 (Sec 2) - TBA [S 03:50 PM - 05:05 PM]",
    "PHRM312 (Sec 2) - TBA [R 03:50 PM - 05:05 PM]",
    "PHRM312 (Sec 3) - ZISLAM [S 03:50 PM - 05:05 PM]",
    "PHRM312 (Sec 3) - ZISLAM [W 03:50 PM - 05:05 PM]",
    "PHRM401 (Sec 1) - MNR [W 02:25 PM - 03:40 PM]",
    "PHRM401 (Sec 1) - MNR [S 03:50 PM - 05:05 PM]",
    "PHRM401 (Sec 2) - TBA [W 02:25 PM - 03:40 PM]",
    "PHRM401 (Sec 2) - TBA [S 03:50 PM - 05:05 PM]",
    "PHRM402 (Sec 1) - SUSMITA [R 10:10 AM - 11:25 AM]",
    "PHRM402 (Sec 1) - SUSMITA [M 03:50 PM - 05:05 PM]",
    "PHRM402 (Sec 2) - SUSMITA [M 02:25 PM - 03:40 PM]",
    "PHRM402 (Sec 2) - SUSMITA [R 03:50 PM - 05:05 PM]",
    "PHRM402-L (Sec 1) - ABIDA [W 10:10 AM - 11:25 AM]",
    "PHRM402-L (Sec 2) - ABIDA [W 11:35 AM - 12:50 PM]",
    "PHRM402-L (Sec 3) - ANIK [R 11:35 AM - 12:50 PM]",
    "PHRM402-L (Sec 4) - FARUK [M 11:35 AM - 12:50 PM]",
    "PHRM403 (Sec 1) - SNR [M 10:10 AM - 11:25 AM]",
    "PHRM403 (Sec 1) - SNR [W 03:50 PM - 05:05 PM]",
    "PHRM403 (Sec 2) - ABIDA [M 08:45 AM - 10:00 AM]",
    "PHRM403 (Sec 2) - ABIDA [R 03:50 PM - 05:05 PM]",
    "PHRM403 (Sec 3) - ABIDA [M 02:25 PM - 03:40 PM]",
    "PHRM403 (Sec 3) - ABIDA [W 03:50 PM - 05:05 PM]",
    "PHRM404 (Sec 1) - TBA [F 09:00 AM - 01:00 PM]",
    "PHRM405 (Sec 1) - SNR [S 08:45 AM - 10:00 AM]",
    "PHRM405 (Sec 1) - SNR [T 08:45 AM - 10:00 AM]",
    "PHRM405 (Sec 2) - SNR [T 10:10 AM - 11:25 AM]",
    "PHRM405 (Sec 2) - SNR [R 10:10 AM - 11:25 AM]",
    "PHRM405 (Sec 3) - TBA [S 10:10 AM - 11:25 AM]",
    "PHRM405 (Sec 3) - TBA [T 02:25 PM - 03:40 PM]",
    "PHRM406 (Sec 1) - MAHMUDU L [S 08:45 AM - 10:00 AM]",
    "PHRM406 (Sec 1) - MAHMUDU L [T 08:45 AM - 10:00 AM]",
    "PHRM406 (Sec 2) - SUSMITA [S 10:10 AM - 11:25 AM]",
    "PHRM406 (Sec 2) - SUSMITA [T 10:10 AM - 11:25 AM]",
    "PHRM406-L (Sec 1) - FARUK [T 11:35 AM - 12:50 PM]",
    "PHRM406-L (Sec 2) - ANIK [T 10:10 AM - 11:25 AM]",
    "PHRM406-L (Sec 3) - TBA [S 11:35 AM - 12:50 PM]",
    "PHRM406-L (Sec 4) - RIPA [S 01:00 PM - 02:15 PM]",
    "PHRM407 (Sec 1) - FARUK [M 03:50 PM - 05:05 PM]",
    "PHRM407 (Sec 1) - FARUK [W 03:50 PM - 05:05 PM]",
    "PHRM407 (Sec 2) - FARUK [MW 08:45 AM - 10:00 AM]",
    "PHRM409 (Sec 1) - DCFH [S 11:35 AM - 12:50 PM]",
    "PHRM409 (Sec 1) - DCFH [T 11:35 AM - 12:50 PM]",
    "PHRM409 (Sec 2) - DCFH [S 10:10 AM - 11:25 AM]",
    "PHRM409 (Sec 2) - DCFH [T 10:10 AM - 11:25 AM]",
    "PHRM409 (Sec 3) - DCFH [S 05:15 PM - 06:30 PM]",
    "PHRM409 (Sec 3) - DCFH [T 05:15 PM - 06:30 PM]",
    "PHRM409-L (Sec 1) - TBA [T 11:35 AM - 12:50 PM]",
    "PHRM409-L (Sec 2) - TBA [R 11:35 AM - 12:50 PM]",
    "PHRM409-L (Sec 3) - DCFH [S 02:25 PM - 03:40 PM]",
    "PHRM409-L (Sec 4) - TBA [R 10:10 AM - 11:25 AM]",
    "PHRM410 (Sec 1) - DRKD [S 02:25 PM - 03:40 PM]",
    "PHRM410 (Sec 1) - DRKD [T 02:25 PM - 03:40 PM]",
    "PHRM410 (Sec 2) - DRKD [S 03:50 PM - 05:05 PM]",
    "PHRM410 (Sec 2) - DRKD [T 03:50 PM - 05:05 PM]",
    "PHRM410 (Sec 3) - TBA [S 05:15 PM - 06:30 PM]",
    "PHRM410 (Sec 3) - TBA [T 05:15 PM - 06:30 PM]",
    "PHRM411 (Sec 1) - FR [W 08:45 AM - 10:00 AM]",
    "PHRM411 (Sec 1) - FR [M 03:50 PM - 05:05 PM]",
    "PHRM411 (Sec 2) - FR [S 10:10 AM - 11:25 AM]",
    "PHRM411 (Sec 2) - FR [W 10:10 AM - 11:25 AM]",
    "PHRM411 (Sec 3) - TBA [MW 08:45 AM - 10:00 AM]",
    "PHRM412 (Sec 1) - KAST [S 01:00 PM - 02:15 PM]",
    "PHRM412 (Sec 1) - KAST [T 01:00 PM - 02:15 PM]",
    "PHRM412 (Sec 2) - KAST [S 08:45 AM - 10:00 AM]",
    "PHRM412 (Sec 2) - KAST [T 08:45 AM - 10:00 AM]",
    "PHRM412 (Sec 3) - ANIK [S 08:45 AM - 10:00 AM]",
    "PHRM412 (Sec 3) - ANIK [T 08:45 AM - 10:00 AM]",
    "PHRM413 (Sec 1) - MNR [MW 08:45 AM - 10:00 AM]",
    "PHRM413 (Sec 2) - NN [MW 08:45 AM - 10:00 AM]",
    "PHRM413 (Sec 3) - MNR [M 01:00 PM - 02:15 PM]",
    "PHRM413 (Sec 3) - MNR [W 01:00 PM - 02:15 PM]",
    "PHRM413-L (Sec 1) - JOYA [M 10:10 AM - 11:25 AM]",
    "PHRM413-L (Sec 2) - DSAI [M 01:00 PM - 02:15 PM]",
    "PHRM413-L (Sec 3) - KAST [T 10:10 AM - 11:25 AM]",
    "PHRM413-L (Sec 4) - RIPA [T 01:00 PM - 02:15 PM]",
    "PHRM414 (Sec 1) - ANIK [MW 03:50 PM - 05:05 PM]",
    "PHRM414 (Sec 2) - ANIK [MR 08:45 AM - 10:00 AM]",
    "PHRM414 (Sec 5) - TBA [R 02:25 PM - 03:40 PM]",
    "PHRM414 (Sec 5) - TBA [T 03:50 PM - 05:05 PM]",
    "PHRM7101 (Sec 1) - NGST [S 10:10 AM - 11:25 AM]",
    "PHRM7101 (Sec 1) - NGST [T 10:10 AM - 11:25 AM]",
    "PHRM7101 (Sec 2) - NGST [S 11:35 AM - 12:50 PM]",
    "PHRM7101 (Sec 2) - NGST [T 11:35 AM - 12:50 PM]",
    "PHRM7101 (Sec 3) - SUSMITA [S 01:00 PM - 02:15 PM]",
    "PHRM7101 (Sec 3) - SUSMITA [T 01:00 PM - 02:15 PM]",
    "PHRM7101-L (Sec 1) - MNR [M 11:35 AM - 12:50 PM]",
    "PHRM7101-L (Sec 2) - FKH [M 01:00 PM - 02:15 PM]",
    "PHRM7101-L (Sec 3) - NN [M 10:10 AM - 11:25 AM]",
    "PHRM7101-L (Sec 4) - MNR [W 11:35 AM - 12:50 PM]",
    "PHRM7101-L (Sec 5) - ABIDA [W 01:00 PM - 02:15 PM]",
    "PHRM7102 (Sec 1) - FR [S 01:00 PM - 02:15 PM]",
    "PHRM7102 (Sec 1) - FR [T 01:00 PM - 02:15 PM]",
    "PHRM7102 (Sec 2) - NN [S 10:10 AM - 11:25 AM]",
    "PHRM7102 (Sec 2) - NN [T 10:10 AM - 11:25 AM]",
    "PHRM7102 (Sec 3) - NN [S 11:35 AM - 12:50 PM]",
    "PHRM7102 (Sec 3) - NN [T 11:35 AM - 12:50 PM]",
    "PHRM7103 (Sec 1) - ZISLAM [M 10:10 AM - 11:25 AM]",
    "PHRM7103 (Sec 1) - ZISLAM [W 10:10 AM - 11:25 AM]",
    "PHRM7103 (Sec 2) - ZISLAM [M 11:35 AM - 12:50 PM]",
    "PHRM7103 (Sec 2) - ZISLAM [W 11:35 AM - 12:50 PM]",
    "PHRM7103 (Sec 3) - DEEA [M 01:00 PM - 02:15 PM]",
    "PHRM7103 (Sec 3) - DEEA [W 01:00 PM - 02:15 PM]",
    "PHRM7103-L (Sec 1) - ZISLAM [S 11:35 AM - 12:50 PM]",
    "PHRM7103-L (Sec 2) - DEEA [S 01:00 PM - 02:15 PM]",
    "PHRM7103-L (Sec 3) - ZISLAM [S 10:10 AM - 11:25 AM]",
    "PHRM7103-L (Sec 4) - DEEA [T 11:35 AM - 12:50 PM]",
    "PHRM7103-L (Sec 5) - RG [T 01:00 PM - 02:15 PM]",
    "PHRM7104 (Sec 1) - ANWAR [M 01:00 PM - 02:15 PM]",
    "PHRM7104 (Sec 1) - ANWAR [W 01:00 PM - 02:15 PM]",
    "PHRM7104 (Sec 2) - DARI [M 10:10 AM - 11:25 AM]",
    "PHRM7104 (Sec 2) - DARI [W 10:10 AM - 11:25 AM]",
    "PHRM7104 (Sec 3) - DARI [M 11:35 AM - 12:50 PM]",
    "PHRM7104 (Sec 3) - DARI [W 11:35 AM - 12:50 PM]",
    "PHRM7201 (Sec 1) - RG [S 11:35 AM - 12:50 PM]",
    "PHRM7201 (Sec 1) - RG [W 11:35 AM - 12:50 PM]",
    "PHRM7201 (Sec 2) - RG [S 01:00 PM - 02:15 PM]",
    "PHRM7201 (Sec 2) - RG [W 01:00 PM - 02:15 PM]",
    "PHRM7201 (Sec 3) - DSAI [S 02:25 PM - 03:40 PM]",
    "PHRM7201 (Sec 3) - DSAI [W 02:25 PM - 03:40 PM]",
    "PHRM7201-L (Sec 1) - DSAI [S 01:00 PM - 02:15 PM]",
    "PHRM7201-L (Sec 2) - TBA [W 03:50 PM - 05:05 PM]",
    "PHRM7201-L (Sec 3) - DSAI [S 11:35 AM - 12:50 PM]",
    "PHRM7201-L (Sec 4) - JOYA [W 11:35 AM - 12:50 PM]",
    "PHRM7201-L (Sec 6) - TBA [W 02:25 PM - 03:40 PM]",
    "PHRM7202 (Sec 1) - JOYA [S 02:25 PM - 03:40 PM]",
    "PHRM7202 (Sec 1) - JOYA [W 02:25 PM - 03:40 PM]",
    "PHRM7202 (Sec 2) - MAHMUDU L [S 11:35 AM - 12:50 PM]",
    "PHRM7202 (Sec 2) - MAHMUDU L [W 11:35 AM - 12:50 PM]",
    "PHRM7202 (Sec 3) - MAHMUDU L [S 01:00 PM - 02:15 PM]",
    "PHRM7202 (Sec 3) - MAHMUDU L [W 01:00 PM - 02:15 PM]",
    "PHRM7203 (Sec 1) - NGST [M 11:35 AM - 12:50 PM]",
    "PHRM7203 (Sec 1) - NGST [R 11:35 AM - 12:50 PM]",
    "PHRM7203 (Sec 2) - RG [M 01:00 PM - 02:15 PM]",
    "PHRM7203 (Sec 2) - RG [R 01:00 PM - 02:15 PM]",
    "PHRM7203 (Sec 3) - RG [M 02:25 PM - 03:40 PM]",
    "PHRM7203 (Sec 3) - RG [R 02:25 PM - 03:40 PM]",
    "PHRM7203-L (Sec 2) - FARUK [S 03:50 PM - 05:05 PM]",
    "PHRM7203-L (Sec 3) - SNR [M 11:35 AM - 12:50 PM]",
    "PHRM7203-L (Sec 4) - NN [R 11:35 AM - 12:50 PM]",
    "PHRM7203-L (Sec 5) - NGST [R 01:00 PM - 02:15 PM]",
    "PHRM7203-L (Sec 6) - ANIK [R 02:25 PM - 03:40 PM]",
    "PHRM7204 (Sec 1) - RIPA [M 02:25 PM - 03:40 PM]",
    "PHRM7204 (Sec 1) - RIPA [R 02:25 PM - 03:40 PM]",
    "PHRM7204 (Sec 2) - RIPA [M 11:35 AM - 12:50 PM]",
    "PHRM7204 (Sec 2) - RIPA [R 11:35 AM - 12:50 PM]",
    "PHRM7204 (Sec 3) - SUSMITA [M 01:00 PM - 02:15 PM]",
    "PHRM7204 (Sec 3) - SUSMITA [R 01:00 PM - 02:15 PM]",
    "PHRM7209 (Sec 1) - ABIDA [T 01:00 PM - 02:15 PM]",
    "PHRM7209 (Sec 4) - DARI [T 11:35 AM - 12:50 PM]",
    "PHRM7301 (Sec 1) - DSAI [M 10:10 AM - 11:25 AM]",
    "PHRM7301 (Sec 1) - DSAI [W 10:10 AM - 11:25 AM]",
    "PHRM7301 (Sec 2) - DSAI [M 11:35 AM - 12:50 PM]",
    "PHRM7301 (Sec 2) - DSAI [W 11:35 AM - 12:50 PM]",
    "PHRM7301 (Sec 3) - RIPA [M 01:00 PM - 02:15 PM]",
    "PHRM7301 (Sec 3) - RIPA [W 01:00 PM - 02:15 PM]",
    "PHRM7301-L (Sec 1) - DSAI [S 10:10 AM - 11:25 AM]",
    "PHRM7301-L (Sec 2) - SUSMITA [S 11:35 AM - 12:50 PM]",
    "PHRM7301-L (Sec 3) - NN [S 01:00 PM - 02:15 PM]",
    "PHRM7301-L (Sec 4) - SUSMITA [S 02:25 PM - 03:40 PM]",
    "PHRM7301-L (Sec 5) - TBA [S 03:50 PM - 05:05 PM]",
    "PHRM7302 (Sec 1) - NN [M 11:35 AM - 12:50 PM]",
    "PHRM7302 (Sec 1) - NN [W 11:35 AM - 12:50 PM]",
    "PHRM7302 (Sec 2) - ZISLAM [M 01:00 PM - 02:15 PM]",
    "PHRM7302 (Sec 2) - ZISLAM [W 01:00 PM - 02:15 PM]",
    "PHRM7302 (Sec 3) - NGST [M 10:10 AM - 11:25 AM]",
    "PHRM7302 (Sec 3) - NGST [W 10:10 AM - 11:25 AM]",
    "PHRM7302-L (Sec 1) - KAST [S 10:10 AM - 11:25 AM]",
    "PHRM7302-L (Sec 2) - KAST [S 11:35 AM - 12:50 PM]",
    "PHRM7302-L (Sec 3) - JOYA [S 01:00 PM - 02:15 PM]",
    "PHRM7302-L (Sec 4) - NN [W 10:10 AM - 11:25 AM]",
    "PHRM7302-L (Sec 5) - NGST [W 11:35 AM - 12:50 PM]",
    "PHRM7303 (Sec 1) - JOYA [T 10:10 AM - 11:25 AM]",
    "PHRM7303 (Sec 1) - JOYA [R 10:10 AM - 11:25 AM]",
    "PHRM7303 (Sec 2) - JOYA [T 11:35 AM - 12:50 PM]",
    "PHRM7303 (Sec 2) - JOYA [R 11:35 AM - 12:50 PM]",
    "PHRM7303 (Sec 3) - DRJA [T 01:00 PM - 02:15 PM]",
    "PHRM7303 (Sec 3) - DRJA [R 01:00 PM - 02:15 PM]",
    "PHRM7303-L (Sec 1) - DRJA [M 10:10 AM - 11:25 AM]",
    "PHRM7303-L (Sec 2) - DRJA [M 11:35 AM - 12:50 PM]",
    "PHRM7303-L (Sec 3) - DRJA [M 01:00 PM - 02:15 PM]",
    "PHRM7303-L (Sec 4) - NZH [W 03:50 PM - 05:05 PM]",
    "PHRM7303-L (Sec 6) - NGST [W 01:00 PM - 02:15 PM]",
    "PHRM7304 (Sec 1) - NZH [T 11:35 AM - 12:50 PM]",
    "PHRM7304 (Sec 1) - NZH [R 11:35 AM - 12:50 PM]",
    "PHRM7304 (Sec 2) - DEEA [T 01:00 PM - 02:15 PM]",
    "PHRM7304 (Sec 2) - DEEA [R 01:00 PM - 02:15 PM]",
    "PHRM7304 (Sec 3) - ZISLAM [T 08:45 AM - 10:00 AM]",
    "PHRM7304 (Sec 3) - ZISLAM [S 02:25 PM - 03:40 PM]",
    "PHRM7304-L (Sec 1) - DEEA [T 10:10 AM - 11:25 AM]",
    "PHRM7304-L (Sec 2) - NGST [T 01:00 PM - 02:15 PM]",
    "PHRM7304-L (Sec 4) - NGST [R 10:10 AM - 11:25 AM]",
    "PHRM7304-L (Sec 5) - NZH [R 01:00 PM - 02:15 PM]",
    "PHRM7304-L (Sec 6) - NZH [R 02:25 PM - 03:40 PM]",
    "PHRM7401 (Sec 1) - ANWAR [T 11:35 AM - 12:50 PM]",
    "PHRM7401 (Sec 1) - ANWAR [R 11:35 AM - 12:50 PM]",
    "PHRM7401 (Sec 3) - ANWAR [M 03:50 PM - 05:05 PM]",
    "PHRM7401 (Sec 3) - ANWAR [R 03:50 PM - 05:05 PM]",
    "PHRM7401-L (Sec 1) - ANWAR [M 02:25 PM - 03:40 PM]",
    "PHRM7401-L (Sec 2) - ABIDA [M 10:10 AM - 11:25 AM]",
    "PHRM7401-L (Sec 3) - FKH [T 01:00 PM - 02:15 PM]",
    "PHRM7401-L (Sec 4) - FKH [T 10:10 AM - 11:25 AM]",
    "PHRM7401-L (Sec 5) - NN [T 01:00 PM - 02:15 PM]",
    "PHRM7402 (Sec 1) - DRJA [S 10:10 AM - 11:25 AM]",
    "PHRM7402 (Sec 1) - DRJA [W 10:10 AM - 11:25 AM]",
    "PHRM7402 (Sec 3) - DRJA [S 01:00 PM - 02:15 PM]",
    "PHRM7402 (Sec 3) - DRJA [W 01:00 PM - 02:15 PM]",
    "PHRM7403 (Sec 1) - ANIK [M 01:00 PM - 02:15 PM]",
    "PHRM7403 (Sec 1) - ANIK [R 01:00 PM - 02:15 PM]",
    "PHRM7403 (Sec 3) - TBA [M 10:10 AM - 11:25 AM]",
    "PHRM7403 (Sec 3) - TBA [R 10:10 AM - 11:25 AM]",
    "PHRM7404 (Sec 1) - DEEA [S 11:35 AM - 12:50 PM]",
    "PHRM7404 (Sec 1) - DEEA [W 11:35 AM - 12:50 PM]",
    "PHRM7404 (Sec 2) - TBA [S 02:25 PM - 03:40 PM]",
    "PHRM7404 (Sec 2) - TBA [W 02:25 PM - 03:40 PM]",
    "PHRM7404 (Sec 3) - DEEA [S 10:10 AM - 11:25 AM]",
    "PHRM7404 (Sec 3) - DEEA [W 10:10 AM - 11:25 AM]",
    "PHRM7405 (Sec 1) - RIPA [T 08:45 AM - 10:00 AM]",
    "PHRM7405 (Sec 1) - RIPA [R 08:45 AM - 10:00 AM]",
    "PHRM7405 (Sec 2) - JOYA [M 11:35 AM - 12:50 PM]",
    "PHRM7405 (Sec 2) - JOYA [R 08:45 AM - 10:00 AM]",
    "PHRM7405 (Sec 3) - TBA [S 08:45 AM - 10:00 AM]",
    "PHRM7405 (Sec 3) - TBA [R 08:45 AM - 10:00 AM]",
    "PHRM7409 (Sec 1) - ANIK [S 03:50 PM - 05:05 PM]",
    "PHRM7409 (Sec 2) - TBA [W 03:50 PM - 05:05 PM]",
    "PHRM7501 (Sec 1) - ANWAR [S 01:00 PM - 02:15 PM]",
    "PHRM7501 (Sec 1) - ANWAR [T 01:00 PM - 02:15 PM]",
    "PHRM7501 (Sec 2) - FARUK [S 02:25 PM - 03:40 PM]",
    "PHRM7501 (Sec 2) - FARUK [R 02:25 PM - 03:40 PM]",
    "PHRM7501 (Sec 3) - FARUK [S 11:35 AM - 12:50 PM]",
    "PHRM7501 (Sec 3) - FARUK [W 11:35 AM - 12:50 PM]",
    "PHRM7501-L (Sec 1) - DARI [S 10:10 AM - 11:25 AM]",
    "PHRM7501-L (Sec 2) - TBA [T 03:50 PM - 05:05 PM]",
    "PHRM7501-L (Sec 3) - DARI [T 10:10 AM - 11:25 AM]",
    "PHRM7501-L (Sec 4) - RG [T 11:35 AM - 12:50 PM]",
    "PHRM7502 (Sec 1) - MNR [S 02:25 PM - 03:40 PM]",
    "PHRM7502 (Sec 1) - MNR [R 02:25 PM - 03:40 PM]",
    "PHRM7502 (Sec 2) - NZH [S 01:00 PM - 02:15 PM]",
    "PHRM7502 (Sec 2) - NZH [T 01:00 PM - 02:15 PM]",
    "PHRM7502 (Sec 3) - MNR [M 10:10 AM - 11:25 AM]",
    "PHRM7502 (Sec 3) - MNR [R 10:10 AM - 11:25 AM]",
    "PHRM7502-L (Sec 1) - TBA [S 10:10 AM - 11:25 AM]",
    "PHRM7502-L (Sec 2) - TBA [S 11:35 AM - 12:50 PM]",
    "PHRM7502-L (Sec 3) - TBA [T 02:25 PM - 03:40 PM]",
    "PHRM7502-L (Sec 4) - ZISLAM [T 11:35 AM - 12:50 PM]",
    "PHRM7503 (Sec 1) - MAHMUDU L [M 02:25 PM - 03:40 PM]",
    "PHRM7503 (Sec 1) - MAHMUDU L [W 02:25 PM - 03:40 PM]",
    "PHRM7503 (Sec 2) - TBA [M 03:50 PM - 05:05 PM]",
    "PHRM7503 (Sec 2) - TBA [W 03:50 PM - 05:05 PM]",
    "PHRM7503 (Sec 3) - JOYA [M 08:45 AM - 10:00 AM]",
    "PHRM7503 (Sec 3) - JOYA [W 10:10 AM - 11:25 AM]",
    "PHRM7504 (Sec 1) - KAST [M 03:50 PM - 05:05 PM]",
    "PHRM7504 (Sec 1) - KAST [W 03:50 PM - 05:05 PM]",
    "PHRM7504 (Sec 2) - KAST [M 02:25 PM - 03:40 PM]",
    "PHRM7504 (Sec 2) - KAST [W 02:25 PM - 03:40 PM]",
    "PHRM7504 (Sec 3) - RG [S 08:45 AM - 10:00 AM]",
    "PHRM7504 (Sec 3) - RG [W 08:45 AM - 10:00 AM]",
    "PHRM7504-L (Sec 2) - FARUK [M 01:00 PM - 02:15 PM]",
    "PHRM7504-L (Sec 3) - SUSMITA [W 11:35 AM - 12:50 PM]",
    "PHRM7504-L (Sec 4) - FARUK [W 01:00 PM - 02:15 PM]",
    "PHRM7504-L (Sec 6) - NGST [T 08:45 AM - 10:00 AM]",
    "PHRM7505 (Sec 1) - ABIDA [M 11:35 AM - 12:50 PM]",
    "PHRM7505 (Sec 1) - ABIDA [R 11:35 AM - 12:50 PM]",
    "PHRM7505 (Sec 2) - RIPA [S 03:50 PM - 05:05 PM]",
    "PHRM7505 (Sec 2) - RIPA [R 03:50 PM - 05:05 PM]",
    "PHRM7505 (Sec 3) - ABIDA [T 10:10 AM - 11:25 AM]",
    "PHRM7505 (Sec 3) - ABIDA [R 01:00 PM - 02:15 PM]",
    "PHRM7505-L (Sec 1) - DSAI [R 10:10 AM - 11:25 AM]",
    "PHRM7505-L (Sec 2) - DSAI [R 01:00 PM - 02:15 PM]",
    "PHRM7505-L (Sec 3) - FR [W 01:00 PM - 02:15 PM]",
    "PHRM7505-L (Sec 4) - RIPA [W 10:10 AM - 11:25 AM]",
    "PHRM7601 (Sec 1) - FKH [T 08:45 AM - 10:00 AM]",
    "PHRM7601 (Sec 1) - FKH [R 08:45 AM - 10:00 AM]",
    "PHRM7601 (Sec 3) - FKH [S 11:35 AM - 12:50 PM]",
    "PHRM7601 (Sec 3) - FKH [T 11:35 AM - 12:50 PM]",
    "PHRM7601-L (Sec 1) - MNR [R 11:35 AM - 12:50 PM]",
    "PHRM7601-L (Sec 2) - FARUK [R 01:00 PM - 02:15 PM]",
    "PHRM7601-L (Sec 3) - NN [R 10:10 AM - 11:25 AM]",
    "PHRM7601-L (Sec 4) - RG [M 10:10 AM - 11:25 AM]",
    "PHRM7602 (Sec 1) - MAHMUDU L [S 08:45 AM - 10:00 AM]",
    "PHRM7602 (Sec 1) - MAHMUDU L [T 08:45 AM - 10:00 AM]",
    "PHRM7602 (Sec 2) - SUSMITA [S 10:10 AM - 11:25 AM]",
    "PHRM7602 (Sec 2) - SUSMITA [T 10:10 AM - 11:25 AM]",
    "PHRM7602-L (Sec 1) - FARUK [T 11:35 AM - 12:50 PM]",
    "PHRM7602-L (Sec 2) - ANIK [T 10:10 AM - 11:25 AM]",
    "PHRM7602-L (Sec 3) - TBA [S 11:35 AM - 12:50 PM]",
    "PHRM7602-L (Sec 4) - RIPA [S 01:00 PM - 02:15 PM]",
    "PHRM7603 (Sec 1) - NZH [S 02:25 PM - 03:40 PM]",
    "PHRM7603 (Sec 1) - NZH [W 02:25 PM - 03:40 PM]",
    "PHRM7603 (Sec 2) - TBA [S 03:50 PM - 05:05 PM]",
    "PHRM7603 (Sec 2) - TBA [R 03:50 PM - 05:05 PM]",
    "PHRM7603 (Sec 3) - ZISLAM [S 03:50 PM - 05:05 PM]",
    "PHRM7603 (Sec 3) - ZISLAM [W 03:50 PM - 05:05 PM]",
    "PHRM7604 (Sec 1) - SUSMITA [R 10:10 AM - 11:25 AM]",
    "PHRM7604 (Sec 1) - SUSMITA [M 03:50 PM - 05:05 PM]",
    "PHRM7604 (Sec 2) - SUSMITA [M 02:25 PM - 03:40 PM]",
    "PHRM7604 (Sec 2) - SUSMITA [R 03:50 PM - 05:05 PM]",
    "PHRM7604-L (Sec 1) - ABIDA [W 10:10 AM - 11:25 AM]",
    "PHRM7604-L (Sec 2) - ABIDA [W 11:35 AM - 12:50 PM]",
    "PHRM7604-L (Sec 3) - ANIK [R 11:35 AM - 12:50 PM]",
    "PHRM7604-L (Sec 4) - FARUK [M 11:35 AM - 12:50 PM]",
    "PHRM7605 (Sec 1) - MNR [MW 08:45 AM - 10:00 AM]",
    "PHRM7605 (Sec 2) - NN [MW 08:45 AM - 10:00 AM]",
    "PHRM7605 (Sec 3) - MNR [M 01:00 PM - 02:15 PM]",
    "PHRM7605 (Sec 3) - MNR [W 01:00 PM - 02:15 PM]",
    "PHRM7605-L (Sec 1) - JOYA [M 10:10 AM - 11:25 AM]",
    "PHRM7605-L (Sec 2) - DSAI [M 01:00 PM - 02:15 PM]",
    "PHRM7605-L (Sec 3) - KAST [T 10:10 AM - 11:25 AM]",
    "PHRM7605-L (Sec 4) - RIPA [T 01:00 PM - 02:15 PM]",
    "PHRM7609 (Sec 1) - KAST [R 02:25 PM - 03:40 PM]",
    "PHRM7609 (Sec 2) - MAHMUDU L [R 02:25 PM - 03:40 PM]",
    "PHRM7701 (Sec 1) - SNR [M 10:10 AM - 11:25 AM]",
    "PHRM7701 (Sec 1) - SNR [W 03:50 PM - 05:05 PM]",
    "PHRM7701 (Sec 2) - ABIDA [M 08:45 AM - 10:00 AM]",
    "PHRM7701 (Sec 2) - ABIDA [R 03:50 PM - 05:05 PM]",
    "PHRM7701 (Sec 3) - ABIDA [M 02:25 PM - 03:40 PM]",
    "PHRM7701 (Sec 3) - ABIDA [W 03:50 PM - 05:05 PM]",
    "PHRM7702 (Sec 1) - SNR [S 08:45 AM - 10:00 AM]",
    "PHRM7702 (Sec 1) - SNR [T 08:45 AM - 10:00 AM]",
    "PHRM7702 (Sec 2) - SNR [T 10:10 AM - 11:25 AM]",
    "PHRM7702 (Sec 2) - SNR [R 10:10 AM - 11:25 AM]",
    "PHRM7702 (Sec 3) - TBA [T 02:25 PM - 03:40 PM]",
    "PHRM7702 (Sec 3) - TBA [S 10:10 AM - 11:25 AM]",
    "PHRM7703 (Sec 1) - DEEA [S 03:50 PM - 05:05 PM]",
    "PHRM7703 (Sec 1) - DEEA [R 03:50 PM - 05:05 PM]",
    "PHRM7703 (Sec 2) - TBA [T 08:45 AM - 10:00 AM]",
    "PHRM7703 (Sec 2) - TBA [R 08:45 AM - 10:00 AM]",
    "PHRM7704 (Sec 1) - TBA [F 09:00 AM - 01:00 PM]",
    "PHRM7705 (Sec 1) - FR [W 08:45 AM - 10:00 AM]",
    "PHRM7705 (Sec 1) - FR [M 03:50 PM - 05:05 PM]",
    "PHRM7705 (Sec 2) - FR [S 10:10 AM - 11:25 AM]",
    "PHRM7705 (Sec 2) - FR [W 10:10 AM - 11:25 AM]",
    "PHRM7705 (Sec 3) - TBA [MW 08:45 AM - 10:00 AM]",
    "PHRM7706 (Sec 1) - DRKD [S 02:25 PM - 03:40 PM]",
    "PHRM7706 (Sec 1) - DRKD [T 02:25 PM - 03:40 PM]",
    "PHRM7706 (Sec 2) - DRKD [S 03:50 PM - 05:05 PM]",
    "PHRM7706 (Sec 2) - DRKD [T 03:50 PM - 05:05 PM]",
    "PHRM7706 (Sec 3) - TBA [S 05:15 PM - 06:30 PM]",
    "PHRM7706 (Sec 3) - TBA [T 05:15 PM - 06:30 PM]",
    "PHRM7801 (Sec 1) - DCFH [S 11:35 AM - 12:50 PM]",
    "PHRM7801 (Sec 1) - DCFH [T 11:35 AM - 12:50 PM]",
    "PHRM7801 (Sec 2) - DCFH [S 10:10 AM - 11:25 AM]",
    "PHRM7801 (Sec 2) - DCFH [T 10:10 AM - 11:25 AM]",
    "PHRM7801 (Sec 3) - DCFH [S 05:15 PM - 06:30 PM]",
    "PHRM7801 (Sec 3) - DCFH [T 05:15 PM - 06:30 PM]",
    "PHRM7801-L (Sec 1) - TBA [T 11:35 AM - 12:50 PM]",
    "PHRM7801-L (Sec 2) - TBA [R 11:35 AM - 12:50 PM]",
    "PHRM7801-L (Sec 3) - DCFH [S 02:25 PM - 03:40 PM]",
    "PHRM7801-L (Sec 4) - TBA [R 10:10 AM - 11:25 AM]",
    "PHRM7802 (Sec 1) - FARUK [M 03:50 PM - 05:05 PM]",
    "PHRM7802 (Sec 1) - FARUK [W 03:50 PM - 05:05 PM]",
    "PHRM7802 (Sec 2) - FARUK [MW 08:45 AM - 10:00 AM]",
    "PHRM7803 (Sec 1) - KAST [S 01:00 PM - 02:15 PM]",
    "PHRM7803 (Sec 1) - KAST [T 01:00 PM - 02:15 PM]",
    "PHRM7803 (Sec 2) - KAST [S 08:45 AM - 10:00 AM]",
    "PHRM7803 (Sec 2) - KAST [T 08:45 AM - 10:00 AM]",
    "PHRM7803 (Sec 3) - ANIK [S 08:45 AM - 10:00 AM]",
    "PHRM7803 (Sec 3) - ANIK [T 08:45 AM - 10:00 AM]",
    "PHRM7806 (Sec 1) - MNR [W 02:25 PM - 03:40 PM]",
    "PHRM7806 (Sec 1) - MNR [S 03:50 PM - 05:05 PM]",
    "PHRM7806 (Sec 2) - TBA [S 03:50 PM - 05:05 PM]",
    "PHRM7806 (Sec 2) - TBA [W 02:25 PM - 03:40 PM]",
    "PHRM7807 (Sec 1) - FKH [R 11:35 AM - 12:50 PM]",
    "PHRM7807 (Sec 1) - FKH [M 02:25 PM - 03:40 PM]",
    "PHRM7807 (Sec 2) - FKH [M 10:10 AM - 11:25 AM]",
    "PHRM7807 (Sec 2) - FKH [R 10:10 AM - 11:25 AM]",
    "PHRM7808 (Sec 1) - ANIK [MW 03:50 PM - 05:05 PM]",
    "PHRM7808 (Sec 2) - ANIK [MR 08:45 AM - 10:00 AM]",
    "PHRM7808 (Sec 5) - TBA [T 03:50 PM - 05:05 PM]",
    "PHRM7808 (Sec 5) - TBA [R 02:25 PM - 03:40 PM]",
    "PHRM9510 (Sec 1) - TBA [F 08:00 AM - 10:30 AM]",
    "PHRM9510-L (Sec 1) - FR [M 05:15 PM - 06:30 PM]",
    "PHRM9511 (Sec 1) - SNR [T 07:00 PM - 09:30 PM]",
    "PHRM9511-L (Sec 1) - MAHMUDU L [R 05:15 PM - 06:30 PM]",
    "PHRM9513 (Sec 1) - DRJA [W 07:00 PM - 09:30 PM]",
    "PHRM9515 (Sec 1) - NZH [R 07:00 PM - 09:30 PM]",
    "PHRM9520 (Sec 1) - DCFH [T 07:00 PM - 09:30 PM]",
    "PHRM9520 (Sec 2) - DCFH [W 07:00 PM - 09:30 PM]",
    "PHRM9521 (Sec 1) - TBA [W 07:00 PM - 09:30 PM]",
    "PHRM9521-L (Sec 1) - TBA [S 05:55 PM - 07:10 PM]",
    "PHRM9522 (Sec 1) - TBA [A 07:00 PM - 09:30 PM]",
    "PHRM9526 (Sec 1) - TBA [A 08:30 AM - 10:00 AM]",
    "PHRM9528 (Sec 1) - TBA [F 02:00 PM - 03:30 PM]",
    "PHRM9529 (Sec 1) - TBA [F 09:00 AM - 01:00 PM]",
    "PHRM9530 (Sec 1) - DSAI [F 10:40 AM - 01:10 PM]",
    "PHRM9530 (Sec 2) - TBA [S 07:00 PM - 09:30 PM]",
    "PHRM9531 (Sec 1) - TBA [F 09:00 AM - 01:00 PM]",
    "PHRM9532 (Sec 1) - DARI [S 07:00 PM - 09:30 PM]",
    "PHRM9532 (Sec 2) - TBA [T 07:00 PM - 09:30 PM]",
    "PHRM9533 (Sec 1) - FR [M 07:00 PM - 09:30 PM]",
    "PHRM9539 (Sec 1) - TBA [F 10:40 AM - 01:40 PM]",
    "PHRM9540 (Sec 1) - TBA [F 10:40 AM - 01:40 PM]",
    "EHS306 (Sec 1) - KNN [TR 08:30 AM - 10:00 AM]",
    "EHS402 (Sec 1) - ASIB [MW 01:30 PM - 03:00 PM]",
    "EHS404 (Sec 1) - DMJAA [TR 04:50 PM - 06:20 PM]",
    "EHS406 (Sec 1) - KNN [S 03:10 PM - 04:40 PM]",
    "EHS406 (Sec 1) - KNN [R 03:00 PM - 04:40 PM]",
    "GEN7202 (Sec 1) - NAB [T 04:50 PM - 06:20 PM]",
    "GEN7202 (Sec 1) - NAB [R 04:50 PM - 06:20 PM]",
    "GEN7203 (Sec 1) - MRWS [T 08:30 AM - 10:00 AM]",
    "GEN7203 (Sec 1) - MRWS [S 08:30 AM - 10:00 AM]",
    "GEN7203 (Sec 2) - MRWS [T 01:30 PM - 03:00 PM]",
    "GEN7203 (Sec 2) - MRWS [R 01:30 PM - 03:00 PM]",
    "GEN7203 (Sec 3) - MEI [MW 08:30 AM - 10:00 AM]",
    "GEN7203 (Sec 4) - MEI [MW 10:10 AM - 11:40 AM]",
    "GEN7205 (Sec 1) - RN [MW 11:50 AM - 01:20 PM]",
    "GEN7205 (Sec 2) - KNH [ST 01:30 PM - 03:00 PM]",
    "GEN7205 (Sec 3) - KNH [ST 04:50 PM - 06:20 PM]",
    "GEN7205 (Sec 4) - JAKIA [MW 11:50 AM - 01:20 PM]",
    "GEN7207 (Sec 1) - MSML [ST 03:10 PM - 04:40 PM]",
    "GEN7207 (Sec 2) - RN [MW 08:30 AM - 10:00 AM]",
    "GEN7207 (Sec 3) - JAKIA [MW 08:30 AM - 10:00 AM]",
    "GEN7208 (Sec 1) - DMLR [ST 01:30 PM - 03:00 PM]",
    "GEN7208 (Sec 2) - DMLR [ST 10:10 AM - 11:40 AM]",
    "GEN7208 (Sec 3) - DMMHT [MW 08:30 AM - 10:00 AM]",
    "GEN7209 (Sec 1) - RTK [ST 08:30 AM - 10:00 AM]",
    "GEN7210 (Sec 1) - EH [MW 11:50 AM - 01:20 PM]",
    "GEN7210 (Sec 2) - EH [MW 03:10 PM - 04:40 PM]",
    "GEN7211 (Sec 1) - DAMA [ST 08:30 AM - 10:00 AM]",
    "GEN7211 (Sec 2) - DAMA [ST 11:50 AM - 01:20 PM]",
    "GEN7214 (Sec 1) - TT [ST 10:10 AM - 11:40 AM]",
    "GEN7214 (Sec 2) - TT [MW 10:10 AM - 11:40 AM]",
    "GEN7224 (Sec 1) - DAAB [ST 10:10 AM - 11:40 AM]",
    "GEN7224 (Sec 2) - DAAB [ST 01:30 PM - 03:00 PM]",
    "GEN7239 (Sec 1) - DMME [ST 08:30 AM - 10:00 AM]",
    "GEN7239 (Sec 2) - DMME [ST 11:50 AM - 01:20 PM]",
    "GEN7239 (Sec 3) - DMMHT [MW 11:50 AM - 01:20 PM]",
    "PHS301 (Sec 1) - DPAC [MW 03:10 PM - 04:40 PM]",
    "PHS302 (Sec 1) - DMZS [MW 08:30 AM - 10:00 AM]",
    "PHS303 (Sec 1) - DPAC [S 03:10 PM - 04:40 PM]",
    "PHS303 (Sec 1) - DPAC [R 03:10 PM - 04:40 PM]",
    "PHS304 (Sec 1) - DMZS [R 08:30 AM - 10:00 AM]",
    "PHS304 (Sec 1) - DMZS [S 08:30 AM - 10:00 AM]",
    "PHS305 (Sec 1) - DMZS [MW 11:50 AM - 01:20 PM]",
    "PHS306 (Sec 1) - DPAC [R 11:50 AM - 01:20 PM]",
    "PHS306 (Sec 1) - DPAC [S 11:50 AM - 01:20 PM]",
    "PHS307 (Sec 1) - RTK [MW 11:50 AM - 01:20 PM]",
    "PHS401 (Sec 1) - DAJF [TR 08:30 AM - 10:00 AM]",
    "PHS403 (Sec 1) - DMHK [MW 10:10 AM - 11:40 AM]",
    "PHS404 (Sec 1) - AMINULI [M 08:30 AM - 10:00 AM]",
    "PHS404 (Sec 1) - AMINULI [W 08:30 AM - 10:00 AM]",
    "PHS405 (Sec 1) - AMINULI [W 10:10 AM - 11:40 AM]",
    "PHS405 (Sec 1) - AMINULI [M 10:10 AM - 11:40 AM]",
    "PHS406 (Sec 1) - DMJAA [TR 01:30 PM - 03:00 PM]",
    "POP7201 (Sec 1) - DLN [MW 10:10 AM - 11:40 AM]",
    "POP7201 (Sec 2) - DLN [MW 01:30 PM - 03:00 PM]",
    "POP7202 (Sec 1) - DAJF [TR 10:10 AM - 11:40 AM]",
    "POP7202 (Sec 2) - MBH [T 10:10 AM - 11:40 AM]",
    "POP7202 (Sec 2) - MBH [R 10:10 AM - 11:40 AM]",
    "POP7203 (Sec 1) - HTM [R 11:50 AM - 01:20 PM]",
    "POP7203 (Sec 1) - HTM [S 11:50 AM - 01:20 PM]",
    "POP7203 (Sec 2) - HTM [S 08:30 AM - 10:00 AM]",
    "POP7203 (Sec 2) - HTM [R 08:30 AM - 10:00 AM]",
    "PPHS204 (Sec 1) - DMHK [MW 01:30 PM - 03:00 PM]",
    "PPHS204 (Sec 2) - DMHK [ST 11:50 AM - 01:20 PM]",
    "PPHS206 (Sec 1) - DMZS [SR 10:10 AM - 11:40 AM]",
    "PPHS206 (Sec 2) - QMR [S 11:50 AM - 01:20 PM]",
    "PPHS206 (Sec 2) - QMR [R 11:50 AM - 01:20 PM]",
    "PPHS207 (Sec 1) - SHM [MW 01:30 PM - 03:00 PM]",
    "PPHS207 (Sec 2) - TBA [S 04:50 PM - 06:20 PM]",
    "PPHS207 (Sec 2) - TBA [R 04:50 PM - 06:20 PM]",
    "PPHS208 (Sec 1) - MBH [T 08:30 AM - 10:00 AM]",
    "PPHS208 (Sec 1) - MBH [R 08:30 AM - 10:00 AM]",
    "PPHS209 (Sec 1) - SHM [S 01:30 PM - 03:00 PM]",
    "PPHS209 (Sec 1) - SHM [T 01:30 PM - 03:00 PM]",
    "PPHS495 (Sec 1) - TBA [A 01:30 PM - 03:00 PM]",
    "PPHS496 (Sec 1) - TBA [A 01:30 PM - 03:00 PM]",
    "PPHS7101 (Sec 1) - SHM [MW 11:50 AM - 01:20 PM]",
    "PPHS7101 (Sec 2) - MAMUN [S 11:50 AM - 01:20 PM]",
    "PPHS7101 (Sec 2) - MAMUN [R 11:50 AM - 01:20 PM]",
    "PPHS7102 (Sec 1) - QMR [ST 04:50 PM - 06:20 PM]",
    "PPHS7102 (Sec 2) - DPAC [T 04:50 PM - 06:20 PM]",
    "PPHS7102 (Sec 2) - DPAC [R 04:50 PM - 06:20 PM]",
    "PPHS7102 (Sec 3) - DAAH [MW 11:50 AM - 01:20 PM]",
    "PPHS7102 (Sec 4) - DAAH [MW 03:10 PM - 04:40 PM]",
    "PPHS7103 (Sec 1) - MRWS [MW 11:50 AM - 01:20 PM]",
    "PPHS7103 (Sec 2) - KNN [MW 04:50 PM - 06:20 PM]",
    "PPHS7104 (Sec 1) - NAZMIN [SR 08:30 AM - 10:00 AM]",
    "PPHS7104 (Sec 2) - NAZMIN [MW 04:50 PM - 06:20 PM]",
    "PPHS7105 (Sec 1) - QMR [MW 04:50 PM - 06:20 PM]",
    "PPHS7105 (Sec 2) - QMR [S 03:10 PM - 04:40 PM]",
    "PPHS7105 (Sec 2) - QMR [R 03:10 PM - 04:40 PM]",
    "PPHS7106 (Sec 1) - RTK [MW 03:10 PM - 04:40 PM]",
    "PPHS7106 (Sec 2) - MSML [ST 01:30 PM - 03:00 PM]",
    "PPHS7201 (Sec 1) - KNN [S 11:50 AM - 01:20 PM]",
    "PPHS7201 (Sec 1) - KNN [R 11:50 AM - 01:20 PM]",
    "PPHS7201 (Sec 2) - ASIB [MW 03:10 PM - 04:40 PM]",
    "PPHS7202 (Sec 1) - RTK [T 10:10 AM - 11:40 AM]",
    "PPHS7202 (Sec 1) - RTK [R 10:10 AM - 11:40 AM]",
    "PPHS7203 (Sec 1) - NAZMIN [R 03:10 PM - 04:40 PM]",
    "PPHS7203 (Sec 1) - NAZMIN [S 03:10 PM - 04:40 PM]",
    "PPHS7203 (Sec 2) - NAZMIN [S 11:50 AM - 01:20 PM]",
    "PPHS7203 (Sec 2) - NAZMIN [R 11:50 AM - 01:20 PM]",
    "PSS301 (Sec 1) - MAMUN [R 03:10 PM - 04:40 PM]",
    "PSS301 (Sec 1) - MAMUN [S 03:10 PM - 04:40 PM]",
    "PSS302 (Sec 1) - TBA [S 04:50 PM - 06:20 PM]",
    "PSS302 (Sec 1) - TBA [T 04:50 PM - 06:20 PM]",
    "PSS303 (Sec 1) - HTM [MW 04:50 PM - 06:20 PM]",
    "PSS307 (Sec 1) - MAMUN [MW 04:50 PM - 06:20 PM]",
    "PSS401 (Sec 1) - TT [MW 01:30 PM - 03:00 PM]",
    "PSS403 (Sec 1) - MAMUN [T 04:50 PM - 06:20 PM]",
    "PSS403 (Sec 1) - MAMUN [R 04:50 PM - 06:20 PM]",
    "SOC7101 (Sec 1) - DFM [MW 11:50 AM - 01:20 PM]",
    "SOC7101 (Sec 2) - HELAL [T 11:50 AM - 01:20 PM]",
    "SOC7101 (Sec 2) - HELAL [R 11:50 AM - 01:20 PM]",
    "SOC7101 (Sec 3) - MASOOM [ST 08:30 AM - 10:00 AM]",
    "SOC7101 (Sec 4) - RHN [MW 08:30 AM - 10:00 AM]",
    "SOC7101 (Sec 5) - IMF [T 03:10 PM - 04:40 PM]",
    "SOC7101 (Sec 5) - IMF [R 03:10 PM - 04:40 PM]",
    "SOC7101 (Sec 6) - SBZ [R 10:10 AM - 11:40 AM]",
    "SOC7101 (Sec 6) - SBZ [S 10:10 AM - 11:40 AM]",
    "SOC7101 (Sec 7) - DKK [SR 03:10 PM - 04:40 PM]",
    "SOC7101 (Sec 8) - DKK [SR 04:50 PM - 06:20 PM]",
    "SOC7101 (Sec 9) - USRA [S 10:10 AM - 11:40 AM]",
    "SOC7101 (Sec 9) - USRA [T 10:10 AM - 11:40 AM]",
    "SOC7101 (Sec 10) - USRA [T 11:50 AM - 01:20 PM]",
    "SOC7101 (Sec 10) - USRA [S 11:50 AM - 01:20 PM]",
    "SOC7101 (Sec 13) - TBA [W 11:50 AM - 01:20 PM]",
    "SOC7101 (Sec 13) - TBA [M 11:50 AM - 01:20 PM]",
    "SOC7101 (Sec 14) - TBA [M 11:50 AM - 01:20 PM]",
    "SOC7101 (Sec 14) - TBA [W 11:50 AM - 01:20 PM]",
    "SOC7102 (Sec 1) - MASOOM [MW 10:10 AM - 11:40 AM]",
    "SOC7102 (Sec 2) - HELAL [MW 03:10 PM - 04:40 PM]",
    "SOC7106 (Sec 1) - MASOOM [MW 08:30 AM - 10:00 AM]",
    "SOC7106 (Sec 2) - SBZ [S 03:10 PM - 04:40 PM]",
    "SOC7106 (Sec 2) - SBZ [R 03:10 PM - 04:40 PM]",
    "SOC7107 (Sec 1) - RHN [R 10:10 AM - 11:40 AM]",
    "SOC7107 (Sec 1) - RHN [S 10:10 AM - 11:40 AM]",
    "SOC7201 (Sec 1) - MZAN [T 03:10 PM - 04:40 PM]",
    "SOC7201 (Sec 1) - MZAN [R 03:10 PM - 04:40 PM]",
    "SOC7202 (Sec 1) - MZAN [R 11:50 AM - 01:20 PM]",
    "SOC7202 (Sec 1) - MZAN [T 11:50 AM - 01:20 PM]",
    "SOC7203 (Sec 1) - HELAL [MW 11:50 AM - 01:20 PM]",
    "SOC7205 (Sec 1) - DARK [TR 10:10 AM - 11:40 AM]",
    "SOC7205 (Sec 2) - DARK [T 11:50 AM - 01:20 PM]",
    "SOC7205 (Sec 2) - DARK [R 11:50 AM - 01:20 PM]",
    "SOC7206 (Sec 1) - RPN [S 10:10 AM - 11:40 AM]",
    "SOC7206 (Sec 1) - RPN [R 10:10 AM - 11:40 AM]",
    "SOC7206 (Sec 2) - SBZ [R 04:50 PM - 06:20 PM]",
    "SOC7206 (Sec 2) - SBZ [T 04:50 PM - 06:20 PM]",
    "SOC7208 (Sec 1) - IMF [MW 01:30 PM - 03:00 PM]",
    "SOC7210 (Sec 1) - RPN [MW 08:30 AM - 10:00 AM]",
    "SOC7218 (Sec 1) - MOU [MW 10:10 AM - 11:40 AM]",
    "SOC7220 (Sec 1) - MASOOM [ST 03:10 PM - 04:40 PM]",
    "SOC7220 (Sec 2) - RPN [MW 10:10 AM - 11:40 AM]",
    "SOC7221 (Sec 1) - IMF [MW 03:10 PM - 04:40 PM]",
    "SOC7301 (Sec 1) - MOU [T 11:50 AM - 01:20 PM]",
    "SOC7301 (Sec 1) - MOU [R 11:50 AM - 01:20 PM]",
    "SOC7303 (Sec 1) - MZAN [MW 10:10 AM - 11:40 AM]",
    "SOC7304 (Sec 1) - SBZ [MW 04:50 PM - 06:20 PM]",
    "SOC7305 (Sec 1) - RPN [T 01:30 PM - 03:00 PM]",
    "SOC7305 (Sec 1) - RPN [R 01:30 PM - 03:00 PM]",
    "SOC7307 (Sec 1) - IMF [T 08:30 AM - 10:00 AM]",
    "SOC7307 (Sec 1) - IMF [R 08:30 AM - 10:00 AM]",
    "SOC7309 (Sec 1) - MZAN [MW 03:10 PM - 04:40 PM]",
    "SOC7311 (Sec 1) - DFM [MW 01:30 PM - 03:00 PM]",
    "SOC7312 (Sec 1) - RHN [MW 11:50 AM - 01:20 PM]",
    "SOC7313 (Sec 1) - RHN [S 11:50 AM - 01:20 PM]",
    "SOC7313 (Sec 1) - RHN [R 11:50 AM - 01:20 PM]",
    "SOC7316 (Sec 1) - HELAL [R 03:10 PM - 04:40 PM]",
    "SOC7316 (Sec 1) - HELAL [T 03:10 PM - 04:40 PM]",
    "SOC7319 (Sec 1) - DFM [TR 10:10 AM - 11:40 AM]",
    "SOC7402 (Sec 1) - MOU [MW 01:30 PM - 03:00 PM]",
    "SOC7403 (Sec 1) - AIMU [ST 10:10 AM - 11:40 AM]",
    "SOC7406 (Sec 1) - DARK [MW 08:30 AM - 10:00 AM]",
    "SOC7407 (Sec 1) - AIMU [ST 11:50 AM - 01:20 PM]",
    "SOC7412 (Sec 1) - DARK [MW 10:10 AM - 11:40 AM]",
    "CHE7108 (Sec 1) - TBA [SR 04:50 PM - 06:20 PM]",
    "CHE7108 (Sec 1) - TBA [T 04:50 PM - 06:50 PM]",
    "CHE7108 (Sec 2) - TBA [W 10:10 AM - 12:10 PM]",
    "CHE7108 (Sec 2) - TBA [SR 04:50 PM - 06:20 PM]",
    "CHE7208 (Sec 1) - MANI [TR 04:50 PM - 06:20 PM]",
    "CHE7208 (Sec 1) - MANI [S 08:00 AM - 10:00 AM]",
    "CHE7208 (Sec 2) - NAZMUS [S 01:30 PM - 03:30 PM]",
    "CHE7208 (Sec 2) - NAZMUS [TR 03:10 PM - 04:40 PM]",
    "CHE7208 (Sec 3) - DMRB [ST 04:50 PM - 06:20 PM]",
    "CHE7208 (Sec 3) - DMRB [A 10:10 AM - 12:10 PM]",
    "GEB201 (Sec 1) - DSN [TR 11:50 AM - 01:20 PM]",
    "GEB201 (Sec 1) - MTQI [S 01:30 PM - 03:30 PM]",
    "GEB201 (Sec 2) - DTNA [S 01:30 PM - 03:30 PM]",
    "GEB201 (Sec 2) - DSN [ST 01:30 PM - 03:00 PM]",
    "GEB201 (Sec 3) - DKBA [MW 01:30 PM - 03:00 PM]",
    "GEB201 (Sec 3) - DKBA [T 08:30 AM - 10:00 AM]",
    "GEB204 (Sec 1) - DMHH [R 01:30 PM - 03:30 PM]",
    "GEB204 (Sec 1) - DMHH [MW 10:10 AM - 11:40 AM]",
    "GEB204 (Sec 2) - MANI [TR 11:50 AM - 01:20 PM]",
    "GEB204 (Sec 2) - MANI [R 01:30 PM - 03:30 PM]",
    "GEB302 (Sec 1) - DMMK [S 11:50 AM - 01:20 PM]",
    "GEB302 (Sec 1) - DMMK [T 11:50 AM - 01:20 PM]",
    "GEB302 (Sec 2) - DTNA [MW 01:30 PM - 03:00 PM]",
    "GEB302 (Sec 3) - TASMIA [TR 03:10 PM - 04:40 PM]",
    "GEB406 (Sec 1) - DMHH [W 01:30 PM - 03:00 PM]",
    "GEB406 (Sec 1) - DMHH [M 01:30 PM - 03:00 PM]",
    "GEB406 (Sec 2) - DMMB [W 11:50 AM - 01:20 PM]",
    "GEB406 (Sec 2) - DMMB [M 11:50 AM - 01:20 PM]",
    "GEB410 (Sec 1) - DMMK [MW 11:50 AM - 01:20 PM]",
    "GEB410 (Sec 2) - NAHSAN [R 04:50 PM - 06:20 PM]",
    "GEB410 (Sec 2) - NAHSAN [A 04:50 PM - 06:20 PM]",
    "GEB490 (Sec 1) - TBA [TBA 12:00 AM - 12:00 AM]",
    "GEB7101 (Sec 1) - MTR [MW 10:10 AM - 11:40 AM]",
    "GEB7101 (Sec 2) - DMMK [ST 08:30 AM - 10:00 AM]",
    "GEB7101 (Sec 3) - DMRB [ST 03:10 PM - 04:40 PM]",
    "GEB7103 (Sec 1) - DKBA [MW 10:10 AM - 11:40 AM]",
    "GEB7103 (Sec 2) - RFM [MW 01:30 PM - 03:00 PM]",
    "GEB7103 (Sec 3) - ZF [ST 08:30 AM - 10:00 AM]",
    "GEB7103 (Sec 4) - NAZMUS [TR 01:30 PM - 03:00 PM]",
    "GEB7104 (Sec 1) - RFM [ST 01:30 PM - 03:00 PM]",
    "GEB7104 (Sec 1) - RFM [T 10:10 AM - 12:10 PM]",
    "GEB7104 (Sec 2) - ZF [M 11:50 AM - 01:20 PM]",
    "GEB7104 (Sec 2) - ZF [MW 08:30 AM - 10:00 AM]",
    "GEB7104 (Sec 3) - TASMIA [MW 11:50 AM - 01:20 PM]",
    "GEB7104 (Sec 3) - TASMIA [S 10:10 AM - 12:10 PM]",
    "GEB7104 (Sec 4) - DMMB [M 01:30 PM - 03:30 PM]",
    "GEB7104 (Sec 4) - DMMB [MW 10:10 AM - 11:40 AM]",
    "GEB7105 (Sec 1) - DMMK [MW 08:30 AM - 10:00 AM]",
    "GEB7105 (Sec 2) - DTNA [MW 10:10 AM - 11:40 AM]",
    "GEB7106 (Sec 1) - DMHH [S 01:30 PM - 03:00 PM]",
    "GEB7106 (Sec 1) - DMHH [T 01:30 PM - 03:00 PM]",
    "GEB7202 (Sec 1) - DABT [R 10:10 AM - 12:10 PM]",
    "GEB7202 (Sec 1) - DABT [MW 10:10 AM - 11:40 AM]",
    "GEB7202 (Sec 2) - DMRI [A 01:30 PM - 03:30 PM]",
    "GEB7202 (Sec 2) - DMRI [TR 03:10 PM - 04:40 PM]",
    "GEB7202 (Sec 3) - DABT [MW 11:50 AM - 01:20 PM]",
    "GEB7202 (Sec 3) - DABT [A 10:10 AM - 12:10 PM]",
    "GEB7203 (Sec 1) - NAZMUS [MW 04:50 PM - 06:20 PM]",
    "GEB7203 (Sec 2) - TASMIA [TR 11:50 AM - 01:20 PM]",
    "GEB7301 (Sec 1) - NAZMUS [SR 04:50 PM - 06:20 PM]",
    "GEB7301 (Sec 2) - TBA [T 10:10 AM - 11:40 AM]",
    "GEB7301 (Sec 2) - TBA [R 10:10 AM - 11:40 AM]",
    "GEB7304 (Sec 1) - MTR [ST 11:50 AM - 01:20 PM]",
    "GEB7304 (Sec 1) - MTR [F 01:30 PM - 03:30 PM]",
    "GEB7304 (Sec 2) - DKBA [W 08:30 AM - 10:00 AM]",
    "GEB7304 (Sec 2) - DKBA [T 01:30 PM - 03:00 PM]",
    "GEB7304 (Sec 2) - DKBA [R 01:30 PM - 03:00 PM]",
    "GEB7305 (Sec 1) - ZF [TR 11:50 AM - 01:20 PM]",
    "GEB7308 (Sec 1) - DABT [ST 11:50 AM - 01:20 PM]",
    "GEB7308 (Sec 1) - DABT [R 01:30 PM - 03:30 PM]",
    "GEB7308 (Sec 2) - MTQI [S 08:00 AM - 10:00 AM]",
    "GEB7308 (Sec 2) - MTQI [MW 10:10 AM - 11:40 AM]",
    "GEB7308 (Sec 3) - MTQI [MW 03:10 PM - 04:40 PM]",
    "GEB7308 (Sec 3) - MTQI [S 10:10 AM - 12:10 PM]",
    "GEB7402 (Sec 1) - DTNA [R 01:30 PM - 03:30 PM]",
    "GEB7402 (Sec 1) - DSN [MW 11:50 AM - 01:20 PM]",
    "GEB7402 (Sec 2) - DTNA [S 11:50 AM - 01:20 PM]",
    "GEB7402 (Sec 2) - DTNA [T 01:30 PM - 03:30 PM]",
    "GEB7402 (Sec 2) - DTNA [T 11:50 AM - 01:20 PM]",
    "GEB7403 (Sec 1) - TASMIA [S 01:30 PM - 03:30 PM]",
    "GEB7403 (Sec 1) - TASMIA [MW 03:10 PM - 04:40 PM]",
    "GEB7403 (Sec 2) - MANI [MW 04:50 PM - 06:20 PM]",
    "GEB7403 (Sec 2) - MANI [S 10:10 AM - 12:10 PM]",
    "GEB7403 (Sec 3) - DMRI [F 10:10 AM - 12:10 PM]",
    "GEB7403 (Sec 3) - DMRI [TR 04:50 PM - 06:20 PM]",
    "GEB7407 (Sec 1) - NAHSAN [R 03:10 PM - 04:40 PM]",
    "GEB7407 (Sec 1) - NAHSAN [A 03:10 PM - 04:40 PM]",
    "GEB7420 (Sec 1) - RFM [ST 03:10 PM - 04:40 PM]",
    "GEB7424 (Sec 1) - MTR [ST 10:10 AM - 11:40 AM]",
    "GEB7426 (Sec 1) - MTQI [T 11:50 AM - 01:20 PM]",
    "GEB7426 (Sec 1) - MTQI [R 11:50 AM - 01:20 PM]",
    "GEB7427 (Sec 1) - RFM [MW 03:10 PM - 04:40 PM]",
    "GEB7428 (Sec 1) - DMHH [ST 10:10 AM - 11:40 AM]",
    "GEB7499 (Sec 1) - TBA [TBA 12:00 AM - 12:00 AM]",
    "EMBA-9501 (Sec 1) - TBA [A 06:30 PM - 09:30 PM]",
    "EMBA-9502 (Sec 1) - TBA [F 03:00 PM - 06:00 PM]",
    "EMBA-9503 (Sec 1) - TBA [F 09:00 AM - 12:00 PM]",
    "EMBA-9504 (Sec 1) - TBA [F 03:00 PM - 06:00 PM]",
    "EMBA-9504 (Sec 2) - TBA [F 06:30 PM - 09:30 PM]",
    "EMBA-9506 (Sec 1) - TBA [A 06:30 PM - 09:30 PM]",
    "FIN9501 (Sec 1) - TBA [F 09:00 AM - 12:00 PM]",
    "FIN9501 (Sec 2) - TBA [M 06:30 PM - 09:30 PM]",
    "FIN9521 (Sec 1) - TBA [S 06:30 PM - 09:30 PM]",
    "FIN9524 (Sec 1) - TBA [F 09:00 AM - 12:00 PM]",
    "HRM9501 (Sec 1) - TBA [F 09:00 AM - 12:00 PM]",
    "HRM9501 (Sec 2) - TBA [M 06:30 PM - 09:30 PM]",
    "HRM9522 (Sec 1) - TBA [M 06:30 PM - 09:30 PM]",
    "HRM9523 (Sec 1) - TBA [A 06:30 PM - 09:30 PM]",
    "MBA-9501 (Sec 1) - TBA [M 06:30 PM - 09:30 PM]",
    "MBA-9502 (Sec 1) - TBA [M 06:30 PM - 09:30 PM]",
    "MBA-9504 (Sec 1) - TBA [T 06:30 PM - 09:30 PM]",
    "MBA-9506 (Sec 1) - TBA [F 06:30 PM - 09:30 PM]",
    "MBA-9508 (Sec 1) - TBA [S 06:30 PM - 09:30 PM]",
    "MBA-9511 (Sec 1) - TBA [A 06:30 PM - 09:30 PM]",
    "MBA-9513 (Sec 1) - TBA [A 03:00 PM - 06:00 PM]",
    "MBA-9513 (Sec 2) - TBA [T 06:30 PM - 09:30 PM]",
    "MGT9600 (Sec 1) - TBA [T 06:30 PM - 09:30 PM]",
    "MGT9600 (Sec 2) - TBA [M 06:30 PM - 09:30 PM]",
    "MIS9501 (Sec 1) - TBA [A 03:00 PM - 06:00 PM]",
    "MIS9501 (Sec 2) - TBA [S 06:30 PM - 09:30 PM]",
    "MKT9501 (Sec 1) - TBA [S 06:30 PM - 09:30 PM]",
    "MKT9501 (Sec 2) - TBA [F 03:00 PM - 06:00 PM]",
    "MKT9521 (Sec 1) - TBA [A 06:30 PM - 09:30 PM]",
    "MKT9527 (Sec 1) - TBA [F 06:30 PM - 09:30 PM]",
    "OPM9501 (Sec 1) - TBA [M 06:30 PM - 09:30 PM]",
    "OPM9501 (Sec 2) - TBA [F 03:00 PM - 06:00 PM]",
    "SCM9523 (Sec 1) - TBA [F 06:30 PM - 09:30 PM]",
    "SCM9527 (Sec 1) - TBA [F 09:00 AM - 12:00 PM]"
];

let courses = [];

const courseList = document.getElementById("courseList");
const selectedCourses = document.getElementById("selectedCourses");
const searchInput = document.getElementById("searchInput");
const selectCount = document.getElementById("selectCount");

let selected = []; // Will store the individual raw course strings
let maxRender = 100;

function getCourseCode(courseStr) {
  return courseStr.split(" (")[0];
}

function getSection(courseStr) {
  const match = courseStr.match(/\(Sec\s+(\d+)\)/);
  return match ? match[1] : null;
}

function getSectionKey(courseStr) {
  return courseStr.split(" [")[0];
}

// Group courses by section
let groupedCoursesMap = new Map();
let groupedCourseKeys = [];

function rebuildCourseGroups() {
  groupedCoursesMap = new Map();
  courses.forEach(c => {
  const key = getSectionKey(c);
  if (!groupedCoursesMap.has(key)) {
    groupedCoursesMap.set(key, []);
  }
  groupedCoursesMap.get(key).push(c);
  });
  groupedCourseKeys = Array.from(groupedCoursesMap.keys());
}

async function loadSpring2027Courses() {
  try {
    const response = await fetch('Updated_Faculty_List_Spring-2027.2026-11-24.13-29-27.xlsx');
    if (!response.ok) throw new Error(`Workbook request failed (${response.status})`);

    const workbook = XLSX.read(await response.arrayBuffer(), { type: 'array' });
    const loadedCourses = [];

    workbook.SheetNames.forEach(sheetName => {
      const rows = XLSX.utils.sheet_to_json(workbook.Sheets[sheetName], {
        header: 1,
        defval: '',
        raw: false
      });

      let courseCode = '';
      let section = '';
      let faculty = '';

      rows.forEach(row => {
        const first = String(row[0] || '').trim();
        const second = row[1];
        const third = String(row[2] || '').trim();
        const timing = String(row[4] || '').trim();

        if (/^[A-Z]+\d+/i.test(first)) {
          courseCode = first.toUpperCase();
          section = second !== '' && second !== null && second !== undefined ? String(second).trim() : '1';
        } else if (second !== '' && second !== null && second !== undefined) {
          section = String(second).trim();
        }
        if (third) faculty = third;

        if (!courseCode || !timing) return;
        if (timing === 'Timing') return;
        if (!/^[A-Z]+\s+\d{1,2}:\d{2}\s+[AP]M\s+-\s+\d{1,2}:\d{2}\s+[AP]M$/.test(timing)) return;

        const sectionNumber = section || '1';
        loadedCourses.push(`${courseCode} (Sec ${sectionNumber}) - ${faculty || 'TBA'} [${timing}]`);
      });
    });

    if (loadedCourses.length) {
      courses = loadedCourses;
    } else {
      courses = fallbackCourses;
      console.warn('The Spring 2027 workbook contained no recognized course rows; fallback data is being used.');
    }
  } catch (error) {
    courses = fallbackCourses;
    console.error('Unable to load Spring 2027 faculty data:', error);
  }

  rebuildCourseGroups();
  if (searchInput) renderCourses(searchInput.value);
  else renderCourses();
  renderSelected();
  if (typeof renderSchedule === 'function') renderSchedule();
}

function parseTiming(courseStr) {
  const match = courseStr.match(/\[([A-Z]+)\s+(\d{1,2}:\d{2}\s+[AP]M)\s+-\s+(\d{1,2}:\d{2}\s+[AP]M)\]/);
  if (!match) return null;
  const days = match[1];
  const start = parseTime(match[2]);
  const end = parseTime(match[3]);
  return { days, start, end };
}

function parseTime(timeStr) {
  const [time, period] = timeStr.split(" ");
  let [hours, mins] = time.split(":").map(Number);
  if (period === "PM" && hours !== 12) hours += 12;
  if (period === "AM" && hours === 12) hours = 0;
  return hours * 60 + mins;
}

function hasClash(timing1, timing2) {
  if (!timing1 || !timing2) return false;
  let dayOverlap = false;
  for (let d of timing1.days) {
    if (timing2.days.includes(d)) {
      dayOverlap = true;
      break;
    }
  }
  if (!dayOverlap) return false;
  return (timing1.start < timing2.end && timing1.end > timing2.start);
}

function parseCourseParts(courseString) {
  // Parse a course string like "ACT101 (Sec 1) - DACY [MW 11:50 AM - 01:20 PM]"
  // and extract: courseCode, sectionNum, faculty, time
  const courseCodeMatch = courseString.match(/^([A-Z]+\d+)/);
  const sectionMatch = courseString.match(/\(Sec (\d+)\)/);
  const facultyMatch = courseString.match(/- ([A-Z]+)\s*\[/);
  const timeMatch = courseString.match(/\[(.+?)\]/);
  
  return {
    courseCode: courseCodeMatch ? courseCodeMatch[1].toLowerCase() : "",
    sectionNum: sectionMatch ? sectionMatch[1] : "",
    faculty: facultyMatch ? facultyMatch[1].toLowerCase() : "",
    time: timeMatch ? timeMatch[1].toLowerCase() : ""
  };
}

function parseAdvancedSearch(searchTerm) {
  // Parse advanced search syntax like "ACT101 2" or "ACT101 sec 2"
  // Returns { courseCode, sectionNum, faculty }
  const result = { courseCode: null, sectionNum: null, faculty: null };
  
  const searchLower = searchTerm.toLowerCase().trim();
  if (!searchLower) return result;
  
  const words = searchLower.split(/\s+/);
  
  // Check if first word matches course code pattern
  if (!/^[a-z]+\d+$/.test(words[0])) {
    return result;
  }
  
  result.courseCode = words[0];
  
  // Look for section number
  for (let i = 1; i < words.length; i++) {
    if (words[i] === 'sec' && i + 1 < words.length) {
      // "sec X" pattern
      const num = words[i + 1];
      if (/^\d+$/.test(num)) {
        result.sectionNum = num;
      }
    } else if (/^\d+$/.test(words[i])) {
      // Direct number after course code
      result.sectionNum = words[i];
    }
  }
  
  return result;
}

function matchesSearchCriteria(courseString, searchTerm) {
  // Check if a course matches the search by checking each parsed field
  // Return true if searchTerm is empty or matches any field
  if (searchTerm === "") return true;
  
  const searchLower = searchTerm.toLowerCase();
  const parts = parseCourseParts(courseString);
  
  // Try advanced search first
  const advancedSearch = parseAdvancedSearch(searchTerm);
  if (advancedSearch.courseCode !== null) {
    // Advanced search found a course code
    if (parts.courseCode !== advancedSearch.courseCode) {
      return false; // Course code doesn't match
    }
    
    // Course code matches, check section number if specified
    if (advancedSearch.sectionNum !== null) {
      if (parts.sectionNum !== advancedSearch.sectionNum) {
        return false; // Section number doesn't match
      }
    }
    
    // Course code matches (and section if required)
    return true;
  }
  
  // Fall back to simple search checking any field
  return (
    parts.courseCode.includes(searchLower) ||
    parts.sectionNum.includes(searchLower) ||
    parts.faculty.includes(searchLower) ||
    parts.time.includes(searchLower)
  );
}

function renderCourses(searchTerm = "") {
  courseList.innerHTML = "";
  
  // First pass: group sections by course code and check if they match search
  const courseCodeGroups = new Map(); // courseCode -> array of {key, parts}
  
  for (let i = 0; i < groupedCourseKeys.length; i++) {
    const key = groupedCourseKeys[i];
    const parts = groupedCoursesMap.get(key);
    
    // Check if any part of this grouped course matches the search criteria
    const matches = searchTerm === "" || parts.some(coursePart => matchesSearchCriteria(coursePart, searchTerm));
    
    const courseCode = getCourseCode(key);
    
    if (!courseCodeGroups.has(courseCode)) {
      courseCodeGroups.set(courseCode, []);
    }
    
    courseCodeGroups.get(courseCode).push({
      key,
      parts,
      matches
    });
  }
  
  // Sort courseCodeGroups by course code (alphabetically/numerically)
  const sortedCourses = Array.from(courseCodeGroups.entries()).sort((a, b) => {
    const codeA = a[0].toLowerCase();
    const codeB = b[0].toLowerCase();
    // Extract letters and numbers for natural sorting
    const aMatch = codeA.match(/([a-z]+)(\d+)/);
    const bMatch = codeB.match(/([a-z]+)(\d+)/);
    if (aMatch && bMatch) {
      if (aMatch[1] !== bMatch[1]) {
        return aMatch[1].localeCompare(bMatch[1]);
      }
      return parseInt(aMatch[2]) - parseInt(bMatch[2]);
    }
    return codeA.localeCompare(codeB);
  });
  
  // Build display structure organized by course code
  let count = 0;
  for (const [courseCode, sections] of sortedCourses) {
    // Sort sections by section number
    const sortedSections = sections.sort((a, b) => {
      const aSecNum = parseInt(parseCourseParts(a.parts[0]).sectionNum) || 0;
      const bSecNum = parseInt(parseCourseParts(b.parts[0]).sectionNum) || 0;
      return aSecNum - bSecNum;
    });
    
    const matchingSections = sortedSections.filter(s => s.matches);
    
    if (matchingSections.length === 0 && searchTerm !== "") continue;
    
    if (count >= maxRender && searchTerm === "") break;
    
    // Create course group container with left border
    const groupDiv = document.createElement("div");
    groupDiv.style.borderLeft = "3px solid var(--neon-cyan)";
    groupDiv.style.paddingLeft = "15px";
    groupDiv.style.marginBottom = "15px";
    
    // Create course code header with section count
    const headerDiv = document.createElement("div");
    headerDiv.style.fontWeight = "700";
    headerDiv.style.color = "var(--accent-primary)";
    headerDiv.style.marginBottom = "10px";
    headerDiv.textContent = `${courseCode} (${matchingSections.length} section${matchingSections.length !== 1 ? 's' : ''})`;
    groupDiv.appendChild(headerDiv);
    
    // Add sections under this course code
    for (const section of matchingSections) {
      const div = document.createElement("div");
      div.className = "course";
      div.style.flexDirection = "column";
      div.style.alignItems = "flex-start";
      div.style.gap = "10px";
      div.style.marginBottom = "10px";
      
      const title = document.createElement("span");
      title.textContent = section.key;
      title.style.fontWeight = "700";
      title.style.color = "var(--accent-primary)";
      
      const timesDiv = document.createElement("div");
      timesDiv.style.fontSize = "0.95rem";
      timesDiv.style.color = "var(--text-muted)";
      timesDiv.style.marginBottom = "5px";
      section.parts.forEach(p => {
        const tMatch = p.match(/\[(.*?)\]/);
        if (tMatch) {
          const timing = extractTiming(p);
          const isLab = timing && (timing.endMin - timing.startMin) > 90;
          const typeBadge = isLab
            ? `<span class="badge-type-tag lab">Lab</span>`
            : `<span class="badge-type-tag theory">Theory</span>`;
          const td = document.createElement("div");
          td.style.display = "flex";
          td.style.alignItems = "center";
          td.style.gap = "6px";
          td.style.margin = "2px 0";
          td.innerHTML = `<span class="course-time-label">• ${tMatch[1]}</span> ${typeBadge}`;
          timesDiv.appendChild(td);
        }
      });
      
      const isSelected = selected.includes(section.parts[0]);
      const btn = document.createElement("button");
      btn.textContent = isSelected ? "Drop Section" : "Add Section";
      if (isSelected) {
        btn.classList.add("btn-remove");
      }
      
      btn.onclick = () => {
        if (isSelected) {
          selected = selected.filter(c => !section.parts.includes(c));
        } else {
          const newCode = getCourseCode(section.key);
          const newSection = getSection(section.key);
          const sameCourseSection = selected.find(c => getCourseCode(c) === newCode && getSection(c) === newSection);
          
          if (!sameCourseSection) {
            // Check if different section of same course exists
            const differentSection = selected.find(c => getCourseCode(c) === newCode);
            if (differentSection) {
              alert(`You have already selected a section for ${newCode}!\nRemove it first if you want to change.`);
              return;
            }
          }
          
          let clashCourse = null;
          for (let p of section.parts) {
            const newTiming = parseTiming(p);
            if (newTiming) {
              clashCourse = selected.find(c => hasClash(newTiming, parseTiming(c)));
              if (clashCourse) break;
            }
          }
          if (clashCourse) {
            const allowClash = confirm(`⚠️ Time clash detected between:\n• ${section.key}\n• ${clashCourse}\n\nDo you want to add it anyway to visualize the clash on your Weekly Timetable Matrix?`);
            if (!allowClash) return;
          }
          
          selected.push(...section.parts);
        }
        renderCourses(searchInput.value);
        renderSelected();
      };
      
      const btnHeaderDiv = document.createElement("div");
      btnHeaderDiv.style.display = "flex";
      btnHeaderDiv.style.justifyContent = "space-between";
      btnHeaderDiv.style.width = "100%";
      btnHeaderDiv.appendChild(title);
      btnHeaderDiv.appendChild(btn);
      
      div.appendChild(btnHeaderDiv);
      if (timesDiv.children.length > 0) {
        div.appendChild(timesDiv);
      }
      
      groupDiv.appendChild(div);
    }
    
    courseList.appendChild(groupDiv);
    count++;
  }
  
  if (count === 0) {
    const msg = document.createElement("div");
    msg.textContent = "No courses found.";
    msg.style.padding = "20px";
    msg.style.color = "var(--text-muted)";
    courseList.appendChild(msg);
  }
}

function renderSelected() {
  selectedCourses.innerHTML = "";
  
  // Group the selected array by section key before displaying
  const selectedGroups = new Map();
  selected.forEach(c => {
    const key = getSectionKey(c);
    if (!selectedGroups.has(key)) selectedGroups.set(key, []);
    selectedGroups.get(key).push(c);
  });

  selectedGroups.forEach((parts, key) => {
    const li = document.createElement("li");
    li.style.flexDirection = "column";
    li.style.alignItems = "flex-start";
    li.style.gap = "8px";
    
    const topRow = document.createElement("div");
    topRow.style.display = "flex";
    topRow.style.justifyContent = "space-between";
    topRow.style.width = "100%";
    
    const title = document.createElement("span");
    title.textContent = key;
    title.style.fontWeight = "600";
    
    const btn = document.createElement("button");
    btn.textContent = "Drop";
    btn.className = "btn-remove";
    btn.style.padding = "5px 12px";
    btn.style.fontSize = "0.8rem";
    
    btn.onclick = () => {
        selected = selected.filter(c => !parts.includes(c));
        renderCourses(searchInput.value);
        renderSelected();
    };
    
    topRow.appendChild(title);
    topRow.appendChild(btn);
    li.appendChild(topRow);
    
    parts.forEach(p => {
        const tMatch = p.match(/\[(.*?)\]/);
        if (tMatch) {
            const timing = extractTiming(p);
            const isLab = timing && (timing.endMin - timing.startMin) > 90;
            const typeBadge = isLab
              ? `<span class="badge-type-tag lab">Lab</span>`
              : `<span class="badge-type-tag theory">Theory</span>`;
            const td = document.createElement("div");
            td.style.display = "flex";
            td.style.alignItems = "center";
            td.style.gap = "6px";
            td.style.fontSize = "0.88rem";
            td.style.color = "var(--text-muted)";
            td.innerHTML = `<span>• ${tMatch[1]}</span> ${typeBadge}`;
            li.appendChild(td);
        }
    });
    
    selectedCourses.appendChild(li);
  });
  
  selectCount.textContent = `${selectedGroups.size} classes selected`;
}

if (searchInput) {
    searchInput.addEventListener("input", (e) => {
        renderCourses(e.target.value);
    });
}

renderCourses();

// ═══════════════════════════════════════════════════════════
// WEEKLY TIMETABLE MATRIX SYSTEM
// ═══════════════════════════════════════════════════════════

const STANDARD_TIMETABLE_SLOTS = [
  { label: "08:30 AM – 10:00 AM", start: 510, end: 600 },
  { label: "10:10 AM – 11:40 AM", start: 610, end: 700 },
  { label: "11:50 AM – 01:20 PM", start: 710, end: 800 },
  { label: "01:30 PM – 03:00 PM", start: 810, end: 900 },
  { label: "03:10 PM – 04:40 PM", start: 910, end: 1000 },
  { label: "04:50 PM – 06:20 PM", start: 1010, end: 1100 }
];

const TIMETABLE_DAYS = [
  { name: "Sunday", code: "S" },
  { name: "Monday", code: "M" },
  { name: "Tuesday", code: "T" },
  { name: "Wednesday", code: "W" },
  { name: "Thursday", code: "R" },
  { name: "Friday", code: "F" },
  { name: "Saturday", code: "A" }
];

function getUniqueWorkHue(id, usedHues) {
  let startHue = 0;
  for (const character of String(id)) {
    startHue = (startHue * 31 + character.charCodeAt(0)) % 360;
  }

  for (let offset = 0; offset < 360; offset++) {
    const hue = (startHue + offset * 137) % 360;
    if (!usedHues.has(hue)) {
      usedHues.add(hue);
      return hue;
    }
  }

  return startHue;
}

function loadCustomWorks() {
  try {
    const saved = JSON.parse(localStorage.getItem("customWorkTimes"));
    const usedHues = new Set();
    return Array.isArray(saved) ? saved.filter(entry =>
      entry &&
      typeof entry.label === "string" &&
      Array.isArray(entry.dayNames) &&
      Number.isFinite(entry.startMin) &&
      Number.isFinite(entry.endMin) &&
      entry.endMin > entry.startMin
    ).map(entry => {
      const hasValidHue = Number.isInteger(entry.colorHue) &&
        entry.colorHue >= 0 &&
        entry.colorHue < 360 &&
        !usedHues.has(entry.colorHue);
      let colorHue;
      if (hasValidHue) {
        colorHue = entry.colorHue;
        usedHues.add(colorHue);
      } else {
        colorHue = getUniqueWorkHue(entry.id || entry.label, usedHues);
      }
      return { ...entry, colorHue };
    }) : [];
  } catch (_) {
    return [];
  }
}

let customWorks = loadCustomWorks();

function escapeHtml(value) {
  return String(value)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#039;");
}

function formatTimeFromMinutes(minutes) {
  let hours = Math.floor(minutes / 60);
  const mins = minutes % 60;
  const period = hours >= 12 ? "PM" : "AM";
  if (hours === 0) hours = 12;
  if (hours > 12) hours -= 12;
  return `${hours}:${String(mins).padStart(2, "0")} ${period}`;
}

function getCourseConflict(entry, ignoreEntryId = null) {
  for (const courseStr of selected) {
    const timing = extractTiming(courseStr);
    if (!timing) continue;
    const days = extractDays(courseStr);
    if (!entry.dayNames.some(dayName => days.includes(TIMETABLE_DAYS.findIndex(day => day.name === dayName)))) continue;
    if (timeRangesOverlap(entry.startMin, entry.endMin, timing.startMin, timing.endMin)) {
      const code = courseStr.match(/^([A-Za-z0-9]+)/);
      return `${code ? code[1] : "Course"} on ${entry.dayNames.filter(dayName =>
        days.includes(TIMETABLE_DAYS.findIndex(day => day.name === dayName))
      ).join(", ")}`;
    }
  }

  for (const existing of customWorks) {
    if (existing.id === ignoreEntryId) continue;
    const sharedDay = entry.dayNames.find(dayName => existing.dayNames.includes(dayName));
    if (sharedDay && timeRangesOverlap(entry.startMin, entry.endMin, existing.startMin, existing.endMin)) {
      return `${existing.label} on ${sharedDay}`;
    }
  }
  return null;
}

function saveCustomWorks() {
  localStorage.setItem("customWorkTimes", JSON.stringify(customWorks));
}

function getActiveCustomWorks() {
  return customWorks.filter(entry => !getCourseConflict(entry, entry.id));
}

function getDayIndex(dayLetter) {
  const dayMap = { 'S': 0, 'M': 1, 'T': 2, 'W': 3, 'R': 4, 'F': 5, 'A': 6 };
  return dayMap[dayLetter] !== undefined ? dayMap[dayLetter] : -1;
}

function extractDays(courseStr) {
  const match = courseStr.match(/\[([A-Za-z]+)\s+/);
  if (!match) return [];
  const dayString = match[1].toUpperCase();
  if (dayString === "TBA") return [];
  const dayMap = { 'S': 0, 'M': 1, 'T': 2, 'W': 3, 'R': 4, 'F': 5, 'A': 6 };
  const days = [];
  for (let i = 0; i < dayString.length; i++) {
    const char = dayString[i];
    if (dayMap[char] !== undefined && !days.includes(dayMap[char])) {
      days.push(dayMap[char]);
    }
  }
  return days;
}

function extractTiming(courseStr) {
  const match = courseStr.match(/\[([A-Za-z]+)\s+(\d{1,2}:\d{2}\s+[AP]M)\s+-\s+(\d{1,2}:\d{2}\s+[AP]M)\]/);
  if (!match) return null;
  return {
    dayStr: match[1],
    startTimeStr: match[2],
    endTimeStr: match[3],
    startMin: parseTime(match[2]),
    endMin: parseTime(match[3])
  };
}

function timeRangesOverlap(start1, end1, start2, end2) {
  return Math.max(start1, start2) < Math.min(end1, end2);
}

// Global drop function for matrix card buttons
window.dropSectionByKey = function(sectionKey) {
  selected = selected.filter(c => getSectionKey(c) !== sectionKey);
  const searchEl = document.getElementById("searchInput");
  if (searchEl) {
    renderCourses(searchEl.value);
  } else {
    renderCourses();
  }
  renderSelected();
  renderSchedule();
};

function renderSchedule() {
  const grid = document.getElementById("scheduleGrid");
  if (!grid) return;

  grid.innerHTML = "";

  const courseMeetings = [];
  const seenMeetings = new Set();
  Array.from(new Set(selected)).forEach(courseStr => {
    const timing = extractTiming(courseStr);
    if (!timing || timing.endMin <= timing.startMin) return;

    const sectionKey = getSectionKey(courseStr);
    const codeMatch = courseStr.match(/^([A-Za-z0-9-]+)/);
    const sectionMatch = courseStr.match(/\((Sec\s+[^)]+)\)/i);
    const facultyMatch = courseStr.match(/- (.+?)\s*\[/);
    const durationMin = timing.endMin - timing.startMin;
    const classType = durationMin > 90 ? "lab" : "theory";

    extractDays(courseStr).forEach(dayIdx => {
      const meetingKey = `${sectionKey}|${dayIdx}|${timing.startMin}|${timing.endMin}`;
      if (seenMeetings.has(meetingKey)) return;
      seenMeetings.add(meetingKey);
      courseMeetings.push({
        courseStr,
        sectionKey,
        dayIdx,
        startMin: timing.startMin,
        endMin: timing.endMin,
        timingStr: `${timing.startTimeStr} - ${timing.endTimeStr}`,
        courseCode: codeMatch ? codeMatch[1] : "COURSE",
        section: sectionMatch ? sectionMatch[1] : "",
        faculty: facultyMatch ? facultyMatch[1] : "TBA",
        durationMin,
        classType
      });
    });
  });

  const activeWorks = getActiveCustomWorks();
  const activeSlots = [...STANDARD_TIMETABLE_SLOTS];
  const firstStandardStart = Math.min(...STANDARD_TIMETABLE_SLOTS.map(slot => slot.start));
  const lastStandardEnd = Math.max(...STANDARD_TIMETABLE_SLOTS.map(slot => slot.end));
  const addExtendedSlot = (start, end) => {
    const overlapsStandard = STANDARD_TIMETABLE_SLOTS.some(slot =>
      timeRangesOverlap(start, end, slot.start, slot.end)
    );
    const extendedRanges = overlapsStandard
      ? [
          ...(start < firstStandardStart ? [[start, Math.min(end, firstStandardStart)]] : []),
          ...(end > lastStandardEnd ? [[Math.max(start, lastStandardEnd), end]] : [])
        ]
      : [[start, end]];

    extendedRanges.forEach(([extendedStart, extendedEnd]) => {
      if (extendedEnd <= extendedStart) return;
      const alreadyAdded = activeSlots.some(slot =>
        slot.start === extendedStart && slot.end === extendedEnd
      );
      if (!alreadyAdded) {
        activeSlots.push({
          label: `${formatTimeFromMinutes(extendedStart)} – ${formatTimeFromMinutes(extendedEnd)}`,
          start: extendedStart,
          end: extendedEnd
        });
      }
    });
  };
  courseMeetings.forEach(meeting => addExtendedSlot(meeting.startMin, meeting.endMin));
  activeWorks.forEach(entry => addExtendedSlot(entry.startMin, entry.endMin));

  activeSlots.sort((a, b) => a.start - b.start);
  const todayIdx = new Date().getDay();

  const cornerHeader = document.createElement("div");
  cornerHeader.className = "tt-col-header corner-header";
  cornerHeader.textContent = "Time Period";
  grid.appendChild(cornerHeader);

  TIMETABLE_DAYS.forEach((dayObj, dayIdx) => {
    const dayHeader = document.createElement("div");
    dayHeader.className = "tt-col-header";
    if (dayIdx === todayIdx) {
      dayHeader.classList.add("today-header");
    }
    dayHeader.textContent = dayObj.name;
    grid.appendChild(dayHeader);
  });

  const conflictingPairs = new Set();
  for (let i = 0; i < courseMeetings.length; i++) {
    for (let j = i + 1; j < courseMeetings.length; j++) {
      const first = courseMeetings[i];
      const second = courseMeetings[j];
      if (
        first.dayIdx === second.dayIdx &&
        first.sectionKey !== second.sectionKey &&
        timeRangesOverlap(first.startMin, first.endMin, second.startMin, second.endMin)
      ) {
        const pairKey = [first.sectionKey, second.sectionKey].sort().join("|");
        conflictingPairs.add(`${first.dayIdx}|${pairKey}`);
      }
    }
  }

  const daysWithClasses = new Set();
  activeSlots.forEach(slot => {
    const timeCell = document.createElement("div");
    timeCell.className = "tt-time-cell";
    timeCell.textContent = slot.label;
    grid.appendChild(timeCell);

    for (let dayIdx = 0; dayIdx < 7; dayIdx++) {
      const matchingCourses = courseMeetings.filter(meeting =>
        meeting.dayIdx === dayIdx &&
        timeRangesOverlap(meeting.startMin, meeting.endMin, slot.start, slot.end)
      );
      const matchingWorks = activeWorks.filter(entry =>
        entry.dayNames.includes(TIMETABLE_DAYS[dayIdx].name) &&
        timeRangesOverlap(entry.startMin, entry.endMin, slot.start, slot.end)
      );
      const conflictingCourses = matchingCourses.filter(course =>
        matchingCourses.some(other =>
          other !== course &&
          other.sectionKey !== course.sectionKey &&
          timeRangesOverlap(course.startMin, course.endMin, other.startMin, other.endMin)
        )
      );
      const hasClash = conflictingCourses.length > 0;
      const hasEvents = matchingCourses.length > 0 || matchingWorks.length > 0;
      if (hasEvents) daysWithClasses.add(dayIdx);

      const cell = document.createElement("div");
      if (!hasEvents) {
        cell.className = "tt-slot-cell slot-free";
        const freeLabel = document.createElement("span");
        freeLabel.textContent = "Free";
        cell.appendChild(freeLabel);
      } else {
        cell.className = `tt-slot-cell slot-events${hasClash ? " slot-clash" : ""}`;
        const eventLabels = matchingCourses.map(course => course.sectionKey)
          .concat(matchingWorks.map(work => work.label));
        cell.title = hasClash
          ? `Time clash: ${conflictingCourses.map(course => course.sectionKey).join(", ")}`
          : eventLabels.join(", ");

        const eventMarkup = [];
        matchingCourses.forEach(course => {
          const isLab = course.classType === "lab";
          const continues = course.startMin < slot.start;
          const isConflicting = conflictingCourses.includes(course);
          eventMarkup.push(`
            <article class="tt-event-card ${course.classType}${isConflicting ? " is-clash" : ""}">
              <div class="tt-event-heading">
                <span class="tt-course-code">${escapeHtml(course.courseCode)}</span>
                <span class="tt-type-pill ${course.classType}">${isLab ? "Lab" : "Theory"}</span>
              </div>
              <span class="tt-sec-badge">${escapeHtml(course.section)}</span>
              <span class="tt-event-time">${continues ? "Continues · " : ""}${escapeHtml(course.timingStr)}</span>
              <div class="tt-event-footer">
                <span class="tt-faculty-badge">${escapeHtml(course.faculty)}</span>
                <button type="button" class="tt-card-drop-btn" data-section-key="${escapeHtml(course.sectionKey)}" title="Drop ${escapeHtml(course.courseCode)}">✕</button>
              </div>
            </article>
          `);
        });
        matchingWorks.forEach(work => {
          const continues = work.startMin < slot.start;
          eventMarkup.push(`
            <article class="tt-event-card work" style="--work-hue: ${work.colorHue}">
              <div class="tt-event-heading">
                <span class="tt-work-label">${escapeHtml(work.label)}</span>
                <span class="tt-work-pill">Custom</span>
              </div>
              <span class="tt-event-time">${continues ? "Continues · " : ""}${escapeHtml(work.startTimeStr)} - ${escapeHtml(work.endTimeStr)}</span>
            </article>
          `);
        });
        if (hasClash) {
          cell.insertAdjacentHTML("beforeend", `<div class="tt-clash-header">Time clash</div>`);
        }
        cell.insertAdjacentHTML("beforeend", eventMarkup.join(""));
      }

      grid.appendChild(cell);
    }
  });

  if (!grid.dataset.dropHandlerBound) {
    grid.addEventListener("click", event => {
      const button = event.target.closest("[data-section-key]");
      if (button) window.dropSectionByKey(button.dataset.sectionKey);
    });
    grid.dataset.dropHandlerBound = "true";
  }

  const uniqueSelectedSections = new Set(selected.map(courseStr => getSectionKey(courseStr)));
  const theorySections = new Set(courseMeetings
    .filter(meeting => meeting.classType === "theory")
    .map(meeting => meeting.sectionKey));
  const labSections = new Set(courseMeetings
    .filter(meeting => meeting.classType === "lab")
    .map(meeting => meeting.sectionKey));
  const totalMinutes = courseMeetings.reduce((total, meeting) =>
    total + meeting.durationMin, 0
  );

  const enrolledCountEl = document.getElementById("ttEnrolledCount");
  if (enrolledCountEl) {
    enrolledCountEl.textContent = `${uniqueSelectedSections.size} Class${uniqueSelectedSections.size !== 1 ? 'es' : ''}`;
  }

  const theoryCountEl = document.getElementById("ttTheoryCount");
  if (theoryCountEl) {
    theoryCountEl.textContent = `${theorySections.size} Theory`;
  }

  const labCountEl = document.getElementById("ttLabCount");
  if (labCountEl) {
    labCountEl.textContent = `${labSections.size} Lab`;
  }

  const hoursEl = document.getElementById("ttWeeklyHours");
  if (hoursEl) {
    const hours = (totalMinutes / 60).toFixed(1);
    hoursEl.textContent = `${hours} hrs/wk`;
  }

  const clashChip = document.getElementById("ttClashChip");
  const clashStatusEl = document.getElementById("ttClashStatus");
  if (clashChip && clashStatusEl) {
    if (conflictingPairs.size > 0) {
      clashChip.classList.add("clash-active");
      clashStatusEl.textContent = `⚠️ ${conflictingPairs.size} Clash${conflictingPairs.size !== 1 ? 'es' : ''}`;
    } else {
      clashChip.classList.remove("clash-active");
      clashStatusEl.textContent = "No Clashes";
    }
  }

  const freeDaysEl = document.getElementById("ttFreeDaysText");
  if (freeDaysEl) {
    const freeDayNames = [];
    TIMETABLE_DAYS.forEach((d, idx) => {
      if (!daysWithClasses.has(idx)) {
        freeDayNames.push(d.name.substring(0, 3));
      }
    });

    if (freeDayNames.length === 7) {
      freeDaysEl.textContent = "All Days Free";
    } else if (freeDayNames.length === 0) {
      freeDaysEl.textContent = "No Free Days";
    } else {
      freeDaysEl.textContent = `Free: ${freeDayNames.join(", ")}`;
    }
  }

  // Update hint banner visibility
  const hintBanner = document.getElementById("timetableHintBanner");
  if (hintBanner) {
    hintBanner.style.display = uniqueSelectedSections.size === 0 && activeWorks.length === 0 ? "flex" : "none";
  }
}

// Attach Action Buttons Listeners
function initTimetableActions() {
  const customWorkBtn = document.getElementById("customWorkTimeBtn");
  const customWorkModal = document.getElementById("customWorkModal");
  const closeCustomWorkModal = document.getElementById("closeCustomWorkModal");
  const customWorkForm = document.getElementById("customWorkForm");
  const customWorkError = document.getElementById("customWorkError");
  const customWorkList = document.getElementById("customWorkList");

  function renderCustomWorkList() {
    if (!customWorkList) return;
    if (customWorks.length === 0) {
      customWorkList.innerHTML = `<div class="custom-work-list-item"><span>No custom work times added.</span></div>`;
      return;
    }
    customWorkList.innerHTML = customWorks.map(entry => {
      const conflict = getCourseConflict(entry, entry.id);
      return `
        <div class="custom-work-list-item">
          <span class="${conflict ? "custom-work-list-conflict" : ""}">
            <strong>${escapeHtml(entry.label)}</strong><br>
            ${entry.dayNames.join(", ")} · ${entry.startTimeStr} - ${entry.endTimeStr}
            ${conflict ? `<br><span style="color:#dc2626">Conflict: ${escapeHtml(conflict)} — not used</span>` : ""}
          </span>
          <button type="button" class="custom-work-remove" data-work-id="${escapeHtml(entry.id)}">Remove</button>
        </div>
      `;
    }).join("");
  }

  if (customWorkBtn && customWorkModal) {
    customWorkBtn.onclick = () => {
      renderCustomWorkList();
      if (customWorkError) customWorkError.textContent = "";
      customWorkModal.style.display = "flex";
      document.getElementById("customWorkLabel")?.focus();
    };
  }
  if (closeCustomWorkModal && customWorkModal) {
    closeCustomWorkModal.onclick = () => {
      customWorkModal.style.display = "none";
    };
  }
  if (customWorkModal) {
    customWorkModal.onclick = event => {
      if (event.target === customWorkModal) customWorkModal.style.display = "none";
    };
  }

  document.addEventListener("keydown", event => {
    if (event.key === "Escape" && customWorkModal?.style.display === "flex") {
      customWorkModal.style.display = "none";
    }
  });

  if (customWorkList) {
    customWorkList.onclick = event => {
      const removeBtn = event.target.closest("[data-work-id]");
      if (!removeBtn) return;
      customWorks = customWorks.filter(entry => entry.id !== removeBtn.dataset.workId);
      saveCustomWorks();
      renderCustomWorkList();
      renderSchedule();
    };
  }

  if (customWorkForm) {
    customWorkForm.onsubmit = event => {
      event.preventDefault();
      const label = document.getElementById("customWorkLabel").value.trim() || "Work";
      const startInput = document.getElementById("customWorkStart").value;
      const endInput = document.getElementById("customWorkEnd").value;
      const dayNames = Array.from(document.querySelectorAll("input[name='customWorkDay']:checked"))
        .map(input => input.value);

      if (dayNames.length === 0) {
        customWorkError.textContent = "Select at least one day.";
        return;
      }

      const [startHours, startMinutes] = startInput.split(":").map(Number);
      const [endHours, endMinutes] = endInput.split(":").map(Number);
      const startMin = startHours * 60 + startMinutes;
      const endMin = endHours * 60 + endMinutes;
      if (endMin <= startMin) {
        customWorkError.textContent = "End time must be later than start time.";
        return;
      }

      const id = `work-${Date.now()}`;
      const entry = {
        id,
        label,
        dayNames,
        startMin,
        endMin,
        colorHue: getUniqueWorkHue(id, new Set(customWorks.map(work => work.colorHue))),
        startTimeStr: formatTimeFromMinutes(startMin),
        endTimeStr: formatTimeFromMinutes(endMin)
      };
      const conflict = getCourseConflict(entry) || getCourseConflict(entry, entry.id);
      if (conflict) {
        customWorkError.textContent = `This time conflicts with ${conflict}. It was not added.`;
        return;
      }

      customWorkError.textContent = "";
      customWorks.push(entry);
      saveCustomWorks();
      renderCustomWorkList();
      renderSchedule();
    };
  }

  const printBtn = document.getElementById("printTimetableBtn");
  if (printBtn) {
    printBtn.onclick = () => window.print();
  }

  const clearBtn = document.getElementById("clearTimetableBtn");
  if (clearBtn) {
    clearBtn.onclick = () => {
      if (selected.length === 0) {
        alert("No courses are currently selected.");
        return;
      }
      if (confirm("Are you sure you want to drop all selected courses from your schedule?")) {
        selected = [];
        const searchEl = document.getElementById("searchInput");
        if (searchEl) renderCourses(searchEl.value);
        else renderCourses();
        renderSelected();
        renderSchedule();
      }
    };
  }

  const copyTextBtn = document.getElementById("copyTimetableTextBtn");
  if (copyTextBtn) {
    copyTextBtn.onclick = () => {
      if (selected.length === 0 && getActiveCustomWorks().length === 0) {
        alert("Set work time or select courses to generate a routine summary.");
        return;
      }
      const uniqueKeys = Array.from(new Set(selected.map(c => getSectionKey(c))));
      let text = "========================================\n";
      text += "   EWU WEEKLY TIMETABLE (SPRING 2027)\n";
      text += "========================================\n\n";

      for (let dayIdx = 0; dayIdx < 7; dayIdx++) {
        const dayClasses = [];
        selected.forEach(courseStr => {
          const days = extractDays(courseStr);
          if (days.includes(dayIdx)) {
            const timing = extractTiming(courseStr);
            const secKey = getSectionKey(courseStr);
            const duration = timing ? (timing.endMin - timing.startMin) : 0;
            const typeLabel = duration > 90 ? "Lab" : "Theory";
            const timeLabel = timing ? `${timing.startTimeStr} - ${timing.endTimeStr}` : "TBA";
            if (!dayClasses.some(dc => dc.secKey === secKey && dc.time === timeLabel)) {
              dayClasses.push({
                secKey,
                typeLabel,
                time: timeLabel,
                startMin: timing ? timing.startMin : 0
              });
            }
          }
        });

        const matchingWorks = getActiveCustomWorks().filter(entry =>
          entry.dayNames.includes(TIMETABLE_DAYS[dayIdx].name)
        );
        if (dayClasses.length > 0 || matchingWorks.length > 0) {
          dayClasses.sort((a, b) => a.startMin - b.startMin);
          text += `📅 ${TIMETABLE_DAYS[dayIdx].name}:\n`;
          matchingWorks.forEach(entry => {
            text += `   • ${entry.label} [Custom Work] [${entry.startTimeStr} - ${entry.endTimeStr}]\n`;
          });
          dayClasses.forEach(c => {
            text += `   • ${c.secKey} [${c.typeLabel}] [${c.time}]\n`;
          });
          text += "\n";
        }
      }

      text += `Total Classes: ${uniqueKeys.length}\n`;
      text += "Generated by EWU Course Selection System\n";

      navigator.clipboard.writeText(text).then(() => {
        const origText = copyTextBtn.textContent;
        copyTextBtn.textContent = "✅ Copied Routine!";
        setTimeout(() => { copyTextBtn.textContent = origText; }, 2200);
      }).catch(() => {
        alert(text);
      });
    };
  }
}

// Tab switching
const tabBtns = document.querySelectorAll(".tab-btn");
const tabContents = document.querySelectorAll(".tab-content");

tabBtns.forEach(btn => {
  btn.addEventListener("click", () => {
    const tabName = btn.getAttribute("data-tab");
    
    // Remove active class from all
    tabBtns.forEach(b => b.classList.remove("active"));
    tabContents.forEach(c => c.classList.remove("active"));
    
    // Add active class to clicked
    btn.classList.add("active");
    const targetTab = document.getElementById(tabName + "-tab");
    if (targetTab) targetTab.classList.add("active");
    
    // Render schedule if switching to schedule tab
    if (tabName === "schedule") {
      renderSchedule();
    }
  });
});

// Update schedule when courses are selected/removed
const originalRenderSelected = renderSelected;
window.renderSelected = function() {
  originalRenderSelected.call(this);
  renderSchedule();
};

// Initial schedule and actions binding
initTimetableActions();
renderSchedule();

// Generate stars
function createStars() {
  const starsContainer = document.getElementById('stars');
  if (!starsContainer) return;
  
  const starCount = 80;
  
  for (let i = 0; i < starCount; i++) {
    const star = document.createElement('div');
    star.className = 'star';
    
    const x = Math.random() * 100;
    const y = Math.random() * 100;
    const size = Math.random() * 2 + 1;
    const duration = Math.random() * 4 + 3;
    const delay = Math.random() * 5;
    const opacity = Math.random() * 0.6 + 0.2;
    
    star.style.left = `${x}%`;
    star.style.top = `${y}%`;
    star.style.width = `${size}px`;
    star.style.height = `${size}px`;
    star.style.setProperty('--duration', `${duration}s`);
    star.style.setProperty('--delay', `${delay}s`);
    star.style.setProperty('--opacity', opacity);
    
    starsContainer.appendChild(star);
  }
}

createStars();
loadSpring2027Courses();
