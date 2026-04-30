from openpyxl import Workbook
from openpyxl.styles import Font, PatternFill, Alignment, Border, Side, numbers
from openpyxl.utils import get_column_letter

wb = Workbook()
wb.remove(wb.active)

# ===================== COLORS =====================
DARK_GREEN   = "1B5E20"
MED_GREEN    = "2E7D32"
LIGHT_GREEN  = "A5D6A7"
PALE_GREEN   = "E8F5E9"
ORANGE       = "E65100"
LIGHT_ORANGE = "FFE0B2"
YELLOW       = "FFF9C4"
BLUE_DARK    = "0D47A1"
BLUE_LIGHT   = "BBDEFB"
WHITE        = "FFFFFF"
GRAY         = "ECEFF1"
RED_LIGHT    = "FFCDD2"

def hdr(ws, row, col, value, bg=DARK_GREEN, fg=WHITE, bold=True, size=11, wrap=True, align="center"):
    cell = ws.cell(row=row, column=col, value=value)
    cell.font = Font(bold=bold, color=fg, size=size, name="Arial")
    cell.fill = PatternFill("solid", start_color=bg)
    cell.alignment = Alignment(horizontal=align, vertical="center", wrap_text=wrap)
    return cell

def val(ws, row, col, value, bg=WHITE, bold=False, color="000000", num_format=None, align="center"):
    cell = ws.cell(row=row, column=col, value=value)
    cell.font = Font(bold=bold, color=color, name="Arial", size=10)
    cell.fill = PatternFill("solid", start_color=bg)
    cell.alignment = Alignment(horizontal=align, vertical="center")
    if num_format:
        cell.number_format = num_format
    return cell

def border_range(ws, min_row, max_row, min_col, max_col):
    thin = Side(style="thin", color="BDBDBD")
    med  = Side(style="medium", color="757575")
    for r in range(min_row, max_row+1):
        for c in range(min_col, max_col+1):
            top    = med if r == min_row else thin
            bottom = med if r == max_row else thin
            left   = med if c == min_col else thin
            right  = med if c == max_col else thin
            ws.cell(r,c).border = Border(top=top, bottom=bottom, left=left, right=right)

# ===================== SHEET 1: معلومات السقابة والعلافة =====================
ws1 = wb.create_sheet("المعدات المطلوبة")
ws1.sheet_view.rightToLeft = True

ws1.column_dimensions["A"].width = 30
ws1.column_dimensions["B"].width = 20
ws1.column_dimensions["C"].width = 20
ws1.column_dimensions["D"].width = 35

# Title
ws1.merge_cells("A1:D1")
hdr(ws1,1,1,"🐔 متطلبات تربية 200 كتكوت كب - دورة 40 يوم", DARK_GREEN, WHITE, True, 14)
ws1.row_dimensions[1].height = 35

ws1.merge_cells("A2:D2")
hdr(ws1,2,1,"المعدات والتجهيزات المطلوبة", MED_GREEN, WHITE, True, 12)
ws1.row_dimensions[2].height = 25

# Headers
for c,txt in enumerate(["البيان","العدد المطلوب","الوحدة","ملاحظات"],1):
    hdr(ws1,3,c,txt, MED_GREEN, WHITE)
ws1.row_dimensions[3].height = 22

# --- Saqaba (Drinkers) ---
ws1.merge_cells("A4:D4")
hdr(ws1,4,1,"أولاً: السقابات (أجهزة الشرب)", LIGHT_GREEN, DARK_GREEN, True, 11)
ws1.row_dimensions[4].height = 20

drinkers = [
    ("السقابات اليدوية (جالون 4 لتر)",  8,  "سقابة", "للأسبوع الأول - 25 كتكوت/سقابة"),
    ("السقابات البيبة (نيبل)",           50, "نيبل",  "بعد الأسبوع الأول - 4 كتكوت/نيبل"),
    ("خزان مياه احتياطي",                1,  "خزان",  "250-500 لتر لضمان استمرارية المياه"),
]
for i,(name,qty,unit,note) in enumerate(drinkers, 5):
    bg = PALE_GREEN if i%2==0 else WHITE
    val(ws1,i,1,name, bg, align="right")
    val(ws1,i,2,qty,  bg, True, BLUE_DARK)
    val(ws1,i,3,unit, bg)
    val(ws1,i,4,note, bg, align="right")
ws1.row_dimensions[5].height = 18
ws1.row_dimensions[6].height = 18
ws1.row_dimensions[7].height = 18

# --- Alafa (Feeders) ---
ws1.merge_cells("A8:D8")
hdr(ws1,8,1,"ثانياً: العلافات (أجهزة العلف)", LIGHT_GREEN, DARK_GREEN, True, 11)
ws1.row_dimensions[8].height = 20

feeders = [
    ("علافات كرتونية / صواني",           8,  "صينية", "الأسبوع الأول - 25 كتكوت/صينية"),
    ("علافات أنبوبية (قُمع)",           10, "علافة", "من الأسبوع الثاني - 20 كتكوت/علافة"),
    ("سنجة (ميزان علف)",                  1,  "جهاز",  "لقياس العلف اليومي بدقة"),
]
for i,(name,qty,unit,note) in enumerate(feeders, 9):
    bg = PALE_GREEN if i%2==0 else WHITE
    val(ws1,i,1,name, bg, align="right")
    val(ws1,i,2,qty,  bg, True, BLUE_DARK)
    val(ws1,i,3,unit, bg)
    val(ws1,i,4,note, bg, align="right")

# --- Other equipment ---
ws1.merge_cells("A12:D12")
hdr(ws1,12,1,"ثالثاً: معدات أخرى", LIGHT_GREEN, DARK_GREEN, True, 11)
ws1.row_dimensions[12].height = 20

others = [
    ("سخانات (بروفان أو كهرباء)",        2,  "سخان", "1 سخان لكل 100 كتكوت في الأسبوع الأول"),
    ("مقياس حرارة",                       2,  "جهاز",  "لمراقبة درجة الحرارة داخل العنبر"),
    ("مقياس رطوبة (هيجروميتر)",           1,  "جهاز",  "الرطوبة المثالية 60-70%"),
    ("ستائر / بلاستيك للعزل",            "حسب العنبر", "-",   "لتنظيم التهوية ودرجة الحرارة"),
    ("فرشة (نشارة / تبن)",               "حسب العنبر", "كجم",  "ارتفاع 5-7 سم"),
]

for i,row in enumerate(others, 13):
    bg = PALE_GREEN if i%2==0 else WHITE
    val(ws1,i,1,row[0], bg, align="right")
    val(ws1,i,2,row[1], bg, True, BLUE_DARK)
    val(ws1,i,3,row[2], bg)
    val(ws1,i,4,row[3], bg, align="right")

# Summary box
ws1.merge_cells("A19:D19")
hdr(ws1,19,1,"ملخص أعداد السقابات والعلافات الأساسية", ORANGE, WHITE, True, 12)
ws1.row_dimensions[19].height = 25

summary_items = [
    ("السقابات اليدوية (أسبوع 1)",  "8 سقابات",  "نسبة 25 كتكوت : 1 سقابة"),
    ("نيبل (أسبوع 2-6)",           "50 نيبل",   "نسبة 4 كتكوت : 1 نيبل"),
    ("علافات صواني (أسبوع 1)",     "8 صواني",   "نسبة 25 كتكوت : 1 صينية"),
    ("علافات أنبوبية (أسبوع 2-6)", "10 علافات", "نسبة 20 كتكوت : 1 علافة"),
]
for i,(item,qty,note) in enumerate(summary_items, 20):
    bg = LIGHT_ORANGE if i%2==0 else YELLOW
    val(ws1,i,1,item, bg, True, ORANGE, align="right")
    val(ws1,i,2,qty,  bg, True, "8B0000")
    val(ws1,i,3,note, bg, align="right")
    ws1.merge_cells(f"C{i}:D{i}")

border_range(ws1, 1, 23, 1, 4)

# ===================== SHEET 2: جدول التربية اليومي =====================
ws2 = wb.create_sheet("جدول التربية اليومي")
ws2.sheet_view.rightToLeft = True

cols_w = [8, 22, 16, 16, 16, 16, 22, 28]
col_letters = ["A","B","C","D","E","F","G","H"]
for letter,w in zip(col_letters, cols_w):
    ws2.column_dimensions[letter].width = w

# Title
ws2.merge_cells("A1:H1")
hdr(ws2,1,1,"📋 جدول تربية 200 كتكوت كب - 40 يوم", DARK_GREEN, WHITE, True, 14)
ws2.row_dimensions[1].height = 35

ws2.merge_cells("A2:H2")
hdr(ws2,2,1,"(الأرقام تقريبية وتعتمد على ظروف التربية - يُراجع الطبيب البيطري دورياً)", MED_GREEN, WHITE, False, 10)
ws2.row_dimensions[2].height = 20

# Column headers
headers = ["اليوم","الأسبوع","العدد المتوقع\n(كتكوت)","الميتة\nالمتوقعة","إجمالي\nالميتة","الوزن\nالمتوقع (جم)","العلف اليومي\nللطير (جم)","العلف الإجمالي\nللقطيع (كجم)"]
for c,h in enumerate(headers, 1):
    hdr(ws2,3,c,h, MED_GREEN, WHITE)
ws2.row_dimensions[3].height = 40

# Data: daily mortality rate ~0.5% per week period and feed per bird (grams)
# Cobb 200-bird standard estimates
daily_data = []

# Feed per bird per day (grams) by day range - Cobb breed standards
feed_per_bird = {
    range(1,4):   13,
    range(4,8):   25,
    range(8,15):  50,
    range(15,22): 85,
    range(22,29): 120,
    range(29,36): 145,
    range(36,41): 160,
}

def get_feed(day):
    for r,f in feed_per_bird.items():
        if day in r:
            return f
    return 160

# Mortality: ~0.3% total/day in week1, then ~0.15%/day after
def daily_mort_rate(day):
    if day <= 7:  return 0.003
    if day <= 14: return 0.002
    if day <= 21: return 0.0015
    return 0.001

def get_week(day):
    weeks = ["الأسبوع الأول","الأسبوع الثاني","الأسبوع الثالث","الأسبوع الرابع","الأسبوع الخامس","الأسبوع السادس"]
    return weeks[min((day-1)//7, 5)]

def get_weight(day):
    weights = {1:42,3:60,7:170,14:430,21:850,28:1350,35:1900,40:2300}
    days = sorted(weights)
    if day <= days[0]: return weights[days[0]]
    if day >= days[-1]: return weights[days[-1]]
    for i in range(len(days)-1):
        d1,d2 = days[i],days[i+1]
        if d1 <= day <= d2:
            w1,w2 = weights[d1],weights[d2]
            return int(w1 + (w2-w1)*(day-d1)/(d2-d1))
    return 0

alive = 200
cumulative_dead = 0

for day in range(1, 41):
    mort_today = round(alive * daily_mort_rate(day))
    if mort_today < 1 and day % 3 == 0: mort_today = 1
    if mort_today > alive: mort_today = 0
    cumulative_dead += mort_today
    alive_after = alive - mort_today
    feed = get_feed(day)
    total_feed_kg = round(alive_after * feed / 1000, 2)
    weight = get_weight(day)
    daily_data.append((day, get_week(day), alive_after, mort_today, cumulative_dead, weight, feed, total_feed_kg))
    alive = alive_after

# Week color bands
week_colors = [PALE_GREEN, YELLOW, LIGHT_ORANGE, BLUE_LIGHT, LIGHT_GREEN, GRAY]

for i, (day,week,alive_n,mort,cum_dead,weight,feed_bird,feed_total) in enumerate(daily_data):
    r = i + 4
    wk_idx = (day-1)//7
    bg = week_colors[min(wk_idx,5)]
    mort_bg = RED_LIGHT if mort > 0 else bg

    val(ws2,r,1,day,        bg, True)
    val(ws2,r,2,week,       bg, False, align="center")
    val(ws2,r,3,alive_n,    bg, True, DARK_GREEN)
    val(ws2,r,4,mort,       mort_bg, True, "C62828" if mort>0 else "000000")
    val(ws2,r,5,cum_dead,   mort_bg, False, "C62828")
    val(ws2,r,6,weight,     bg, False, BLUE_DARK, "#,##0")
    val(ws2,r,7,feed_bird,  bg, False, "000000", "#,##0")
    val(ws2,r,8,feed_total, bg, True, MED_GREEN, "#,##0.00")
    ws2.row_dimensions[r].height = 18

# Totals row
total_row = 44
ws2.merge_cells(f"A{total_row}:B{total_row}")
hdr(ws2,total_row,1,"إجمالي الدورة (40 يوم)", DARK_GREEN, WHITE, True, 11)

total_dead = daily_data[-1][4]
final_alive = daily_data[-1][2]
total_feed = sum(d[7] for d in daily_data)

val(ws2,total_row,3, final_alive,   LIGHT_GREEN, True, DARK_GREEN)
val(ws2,total_row,4, "-",           LIGHT_GREEN)
val(ws2,total_row,5, total_dead,    RED_LIGHT,   True, "C62828")
val(ws2,total_row,6, daily_data[-1][5], BLUE_LIGHT, True, BLUE_DARK, "#,##0")
val(ws2,total_row,7, "-",           LIGHT_GREEN)
val(ws2,total_row,8, round(total_feed,2), LIGHT_GREEN, True, DARK_GREEN, "#,##0.00")

border_range(ws2, 1, 44, 1, 8)

# ===================== SHEET 3: ملخص الدورة =====================
ws3 = wb.create_sheet("ملخص الدورة")
ws3.sheet_view.rightToLeft = True
ws3.column_dimensions["A"].width = 32
ws3.column_dimensions["B"].width = 22
ws3.column_dimensions["C"].width = 32

ws3.merge_cells("A1:C1")
hdr(ws3,1,1,"📊 ملخص دورة التربية - 200 كتكوت كب 40 يوم", DARK_GREEN, WHITE, True, 14)
ws3.row_dimensions[1].height = 35

summary = [
    ("البيان", "القيمة", "ملاحظة"),
    None,  # separator
    ("عدد الكتاكيت المبدئي", "200 كتكوت", "يوم 1"),
    ("مدة الدورة", "40 يوم", "كتكوت كب للحم"),
    ("المساحة المطلوبة (10 كتكوت/م²)", "20 م²", "حد أدنى - يُفضل 25 م²"),
    None,
    ("السقابات اليدوية (أسبوع 1)", "8 سقابات", "معدل 25 كتكوت : 1 سقابة"),
    ("النيبل (أسبوع 2-6)", "50 نيبل", "معدل 4 كتكوت : 1 نيبل"),
    ("العلافات صواني (أسبوع 1)", "8 صواني", "معدل 25 كتكوت : 1 صينية"),
    ("العلافات أنبوبية (أسبوع 2-6)", "10 علافات", "معدل 20 كتكوت : 1 علافة"),
    None,
    ("إجمالي الميتة المتوقعة", f"{total_dead} طائر", f"نسبة {round(total_dead/200*100,1)}% - طبيعي أقل من 5%"),
    ("الكتاكيت الناجية المتوقعة", f"{final_alive} طائر", ""),
    ("إجمالي العلف للدورة", f"{round(total_feed,1)} كجم", "علف بادئ + نامي + ناهٍ"),
    ("الوزن المتوقع عند التسويق", "2200-2400 جم", "يوم 40"),
    None,
    ("درجة الحرارة أسبوع 1", "33-35°م", "تقل 3°م كل أسبوع"),
    ("درجة الحرارة أسبوع 4-6", "20-22°م", ""),
    ("الرطوبة النسبية", "60-70%", "طوال الدورة"),
    None,
    ("أنواع العلف", "", ""),
    ("  علف بادئ (Starter)", "أسبوع 1-2", "بروتين 22-24%"),
    ("  علف نامٍ (Grower)",  "أسبوع 3-4", "بروتين 19-21%"),
    ("  علف ناهٍ (Finisher)", "أسبوع 5-6", "بروتين 17-19%"),
]

r = 2
for row in summary:
    if row is None:
        ws3.row_dimensions[r].height = 8
        r += 1
        continue
    if row[0] == "البيان":
        for c,txt in enumerate(row,1):
            hdr(ws3,r,c,txt, MED_GREEN, WHITE)
        ws3.row_dimensions[r].height = 22
        r+=1
        continue
    bg = PALE_GREEN if r%2==0 else WHITE
    if row[1] == "":
        ws3.merge_cells(f"A{r}:C{r}")
        hdr(ws3,r,1,row[0], LIGHT_GREEN, DARK_GREEN, True, 10)
    else:
        val(ws3,r,1,row[0], bg, True, align="right")
        val(ws3,r,2,row[1], bg, True, BLUE_DARK)
        val(ws3,r,3,row[2], bg, False, align="right")
    ws3.row_dimensions[r].height = 20
    r+=1

border_range(ws3, 1, r-1, 1, 3)

# ===================== SAVE =====================
out = "/mnt/user-data/outputs/تربية_200_كتكوت_كب.xlsx"
wb.save(out)
print("Saved:", out)
