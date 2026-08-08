def compile_report(report):
    title = report.title.upper()
    rows = report.rows
    return title + ":" + str(len(rows))
