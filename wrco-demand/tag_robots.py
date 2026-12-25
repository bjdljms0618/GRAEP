#!/usr/bin/env python3
"""给 demand.json 的每条需求标注机器人类型，输出 ../wrco-atlas/demand.json。

用法：python3 wrco-demand/tag_robots.py
标签写法：类型[.子类][!]，带 ! 表示原文写明了这类机器人，不带表示按任务推断。
图谱五类：hum 人形 / arm 机械臂 / quad 四足 / mm 复合 / amr 轮式服务；其余为图谱暂未收录的类型。
子类：hum.w 只对应轮式人形；amr.d 配送 / amr.c 清洁 / amr.g 迎宾；quad.show 演艺教育。
空标签 = 原文没有指明类型，不猜。
"""
import json, pathlib, re, sys
ROOT = pathlib.Path(__file__).resolve().parent
ATLAS = {'hum', 'arm', 'quad', 'mm', 'amr'}
OTHER = {'surgery': '手术机器人', 'rehab': '康复机器人与外骨骼', 'care': '护理机器人', 'massage': '理疗推拿机器人',
         'disinfect': '消毒机器人', 'companion': '陪伴机器人', 'diag': '辅助诊疗机器人', 'edu': '教育机器人',
         'patrol': '轮式与防爆巡检机器人', 'rescue': '救援与危险作业机器人', 'uav': '无人机', 'uw': '水下机器人',
         'agv': 'AGV 与仓储机器人', 'agri': '农林机器人', 'mine': '矿山专用机器人', 'build': '建筑施工机器人',
         'infra': '桥梁与管涵检测机器人', 'power': '电力作业机器人', 'sweep': '环卫清扫机器人', 'gantry': '桁架机器人'}
AGG = {'m14', 'm59'}  # 汇总条目，逐条需求已单独收录，避免重复计数
CATFIX = {'zj1': ['制造'], 'zj6': ['制造'], 'hb152': ['制造', '物流仓储']}  # 原先误归“综合”
TAGS = '''
hb1 rehab! care! companion! patrol
hb6 edu!
hb8 edu! uav!
hb9 edu!
hb12 gantry!
hb13 edu!
hb14 amr.d
hb15 arm
hb16 massage!
hb17 edu!
hb18 edu!
hb19 edu!
hb21 edu
hb22 surgery!
hb23 amr.g amr.d
hb24 surgery!
hb25 massage!
hb27 surgery!
hb28 surgery!
hb29 amr.d!
hb30 disinfect!
hb31 surgery!
hb32 amr.g
hb34 rehab!
hb35 care! companion!
hb37 massage!
hb39 amr.d!
hb40 rehab!
hb41 massage!
hb43 disinfect!
hb44 care!
hb45 care!
hb46 care!
hb47 rehab! care!
hb48 care!
hb49 companion!
hb50 rehab!
hb51 patrol!
hb52 surgery!
hb53 rehab!
hb54 massage!
hb56 amr.d!
hb57 disinfect!
hb58 rescue!
hb59 diag!
hb60 massage!
hb62 disinfect!
hb63 massage!
hb64 arm
hb65 care!
hb66 companion!
hb67 surgery
hb70 surgery!
hb71 rehab!
hb72 surgery!
hb73 care!
hb74 care!
hb75 care!
hb76 care!
hb77 companion!
hb78 rehab!
hb79 patrol!
hb80 patrol! amr.d
hb82 care!
hb83 care!
hb84 patrol!
hb85 amr.d amr.c rehab companion
hb87 care! patrol! companion!
hb88 agri!
hb89 agri!
hb90 agri!
hb91 agri!
hb92 agri! uav!
hb93 agri!
hb94 agri!
hb95 agri!
hb96 agri!
hb97 agri! amr.c
hb98 agri!
hb99 agri!
hb100 agri!
hb101 agri!
hb102 power!
hb103 patrol!
hb104 patrol!
hb105 patrol!
hb106 patrol!
hb107 patrol!
hb108 patrol!
hb109 patrol!
hb110 patrol!
hb111 uav!
hb112 arm
hb113 arm!
hb114 agv!
hb115 agv!
hb116 arm!
hb117 mm
hb118 agv!
hb120 agv!
hb121 agv!
hb122 patrol!
hb123 patrol
hb124 rescue!
hb125 rescue!
hb126 arm!
hb127 arm!
hb128 arm!
hb129 arm!
hb130 arm!
hb131 arm!
hb132 arm
hb133 arm
hb134 agv!
hb135 agv!
hb136 arm!
hb137 arm agv!
hb138 build!
hb139 build!
hb140 arm
hb141 arm
hb142 arm
hb143 agv!
hb144 arm
hb145 arm patrol!
hb146 arm!
hb147 arm
hb148 arm
hb150 arm!
hb152 arm!
hb153 arm
hb154 patrol!
hb155 agv! arm
hb159 arm
hb160 infra!
hb161 build!
hb162 arm
hb163 arm
hb164 amr.d
hb165 arm
zj1 hum!
zj2 quad!
zj3 hum.w!
zj4 hum.w! uav!
zj5 quad!
zj6 quad!
zj7 quad! patrol!
zj8 hum! quad.show!
zj9 quad!
zj10 quad! hum!
zj11 hum!
zj12 hum
zj13 hum! quad! uav!
zj14 mm
zj15 arm!
zj16 quad!
zj17 hum! arm!
zj19 hum.w! amr.c!
zj20 hum.w! quad!
zj21 hum!
zj22 hum! quad!
zj23 hum!
zj24 mm!
zj25 hum!
zj26 quad! hum! patrol!
zj27 hum!
zj28 arm! agv!
zj29 arm
zj30 hum!
zj31 hum!
zj32 hum.w!
zj33 hum!
zj34 quad!
zj35 hum!
zj37 edu! hum
zj38 mm!
zj40 uw!
zj42 sweep!
zj43 patrol!
zj62 uav!
m2 mine! rehab!
m3 mine!
m4 hum!
m5 care companion
m6 agri!
m12 care surgery rescue build
m17 rescue
m18 care rescue
m20 hum!
m22 mine
m24 hum!
m29 surgery agri
m31 hum!
m33 build!
m35 patrol!
m36 hum!
m37 amr
m38 quad!
m39 mine
m40 agri
m41 surgery!
m42 arm!
m43 hum.w!
m45 rescue!
m46 rescue!
m47 hum!
m50 mine!
m51 sweep!
m52 mine!
m55 mine
m56 agri
m58 hum!
m60 arm!
m61 surgery!
m62 build!
m63 build!
m65 build
m67 quad! uw! rescue
m69 infra!
m70 hum!
m74 agri!
m75 uav!
m77 uav!
m78 patrol!
m80 hum!
m81 care
'''
def main():
    d = json.loads((ROOT / 'demand.json').read_text('utf8'))
    tags = {}
    for line in TAGS.split('\n'):
        if line.strip():
            k, *v = line.split(); assert k not in tags, k; tags[k] = v
    ids = {x['id'] for x in d}
    assert not set(tags) - ids, ('标签指向不存在的条目', sorted(set(tags) - ids))
    out = []
    for x in d:
        bots = []
        for t in tags.get(x['id'], []):
            sure = t.endswith('!'); t = t.rstrip('!'); key, _, sub = t.partition('.')
            assert key in ATLAS or key in OTHER, t
            bots.append({'t': key, **({'sub': sub} if sub else {}), 'sure': sure})
        y = {k: v for k, v in x.items() if v not in (None, '')}
        y['date'] = re.sub(r' 00:00:00$', '', x.get('date') or '')
        y['deadline'] = re.sub(r' 00:00:00$', '', x.get('deadline') or '')
        y['cats'] = CATFIX.get(x['id'], x['cats'])
        y['bots'] = bots
        if x['id'] in AGG: y['agg'] = True
        out.append(y)
    doc = {'types': OTHER, 'items': out}
    (ROOT.parent / 'wrco-atlas' / 'demand.json').write_text(json.dumps(doc, ensure_ascii=False, separators=(',', ':')), 'utf8')
    return out
if __name__ == '__main__':
    out = main()
    if '-v' in sys.argv:
        for x in out:
            if not x['bots']: print('未指明', x['id'], x['name'], '|', x.get('task', '')[:70])
    print(len(out), '条；已标类型', sum(bool(x['bots']) for x in out))
