# Authoring helpers for opt-in native answer descriptors.
def scalar(key,label,expected,unit='',exact=False):return dict(key=key,label=label,type='number',expected=expected,mechanics=dict(kind='scalar',expected=expected,unit=unit,precision='exact'if exact else'3sf'))
def choice(key,label,options,expected):return dict(key=key,label=label,type='choice',options=options,expected=expected)
def interval(key,label,lower,upper,variable='z',unit='',closed=(True,True),exact=False):
 return dict(key=key,label=label,type='set',expected=('['if closed[0]else'(')+lower+','+upper+(']'if closed[1]else')'),mechanics=dict(kind='interval',lower=dict(kind='scalar',expected=lower,unit=unit,precision='exact'if exact else'3sf'),upper=dict(kind='scalar',expected=upper,unit=unit,precision='exact'if exact else'3sf'),lowerInclusive=closed[0],upperInclusive=closed[1],variable=variable))

def formula(key,label,expected,variables,positive,unit=''):return dict(key=key,label=label,type='polynomial',expected=expected,mechanics=dict(kind='formula',expected=expected,variables=variables,positive=positive,unit=unit))

def category(key,label,accepted):return dict(key=key,label=label,type='number',expected=accepted[0],mechanics=dict(kind='classification',accepted=accepted))

def angle(key,label,expected):return dict(key=key,label=label,type='number',expected=expected,mechanics=dict(kind='scalar',expected=expected,unit='degrees',precision='1dp'))
