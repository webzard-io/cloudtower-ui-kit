import { Color } from "@src/styles/token/color";
import { useKitDispatch } from "@src/core/KitStoreProvider";
import { convertDataStruct } from "@src/core/Metric/metric";
import MetricActions from "@src/core/Metric/MetricActions";
import MetricLegend from "@src/core/Metric/MetricLegend";
import { MetricLegendTabStyle } from "@src/core/Metric/styled";
import TooltipFormatter from "@src/core/Metric/TooltipFormatter";
import { GraphType, IMetric } from "@src/core/Metric/type";
import useParrotTranslation from "@src/hooks/useParrotTranslation";
import { ChartActions } from "@src/store";
import cs from "classnames";
import dayjs from "dayjs";
import React, { useCallback, useMemo, useState } from "react";
import {
  Area,
  AreaChart,
  ResponsiveContainer,
  Tooltip,
  TooltipProps,
  XAxis,
  YAxis,
} from "recharts";
import { CategoricalChartFunc } from "recharts/types/chart/generateCategoricalChart";
import {
  NameType,
  Payload,
  ValueType,
} from "recharts/types/component/DefaultTooltipContent";
import { AxisDomain } from "recharts/types/util/types";

export interface IChartProps<
  TValue extends ValueType = string,
  TName extends NameType = number,
> {
  metricName: string;
  yAxisAlign?: "left" | "right";
  showXAxis?: boolean;
  showLegend?: boolean;
  syncId: string;
  height: number;
  type: GraphType;
  mode?: "simple" | "legend" | "single";
  averageLine?: boolean;
  dropdown?: React.ReactNode;
  onLabelsChange?: (labels: string[]) => void;
  metric: IMetric;
  yAxisProps?: {
    domain?: AxisDomain;
    ticks?: (string | number)[];
    tickFormatter?: (value: any, index: number) => string;
  };
  xAxisProps?: {
    domain?: AxisDomain;
    ticks?: (string | number)[];
    tickFormatter?: (value: any, index: number) => string;
  };
  actionsProps?: {
    show?: boolean;
    info: {
      current: string;
      max: string;
    };
  };
  tooltipProps: TooltipProps<TValue, TName> & {
    format?: (payload: Payload<number, string>) => string;
  };
}

const RenderChart = (props: IChartProps) => {
  const {
    metricName,
    showLegend,
    syncId,
    showXAxis,
    yAxisAlign,
    height,
    type,
    mode = "legend",
    dropdown,
    onLabelsChange,
    metric,
    yAxisProps,
    xAxisProps,
    actionsProps,
    tooltipProps,
  } = props;

  const { t } = useParrotTranslation();

  const dispatch = useKitDispatch();
  const [deselected, setDeselected] = useState<string[]>([]);

  const streams = useMemo(() => metric.sample_streams, [metric]);

  const legends = useMemo(() => {
    return metric.sample_streams.map((stream) => stream.legend);
  }, [metric.sample_streams]);

  const areaChartData = useMemo(
    () => convertDataStruct(streams.map((stream) => stream.points)),
    [streams],
  );

  const onLegendClick = useCallback(
    (id) => {
      setDeselected((prev) => {
        const include = prev.includes(id);
        const newDeselected = include
          ? prev.filter((r) => r !== id)
          : [...prev, id];
        onLabelsChange?.(newDeselected);
        return newDeselected.length >= streams!.length ? prev : newDeselected;
      });
    },
    [onLabelsChange, streams],
  );

  const hidePointer: CategoricalChartFunc = useCallback(() => {
    dispatch({
      type: ChartActions.SET_POINTER,
      payload: { visible: false, uuid: syncId },
    });
  }, [dispatch, syncId]);

  const handleMouseMove: CategoricalChartFunc = useCallback(
    (e) => {
      if (e.isTooltipActive) {
        const { chartX, activePayload } = e;
        if (!activePayload?.[0]?.payload) {
          return;
        }
        dispatch({
          type: ChartActions.SET_POINTER,
          payload: {
            uuid: syncId,
            visible: true,
            left: chartX,
            text: dayjs(Number(activePayload[0].payload.t)).format(
              "MM-DD HH:mm:ss",
            ),
            value: activePayload[0].payload.v,
          },
        });
      }
    },
    [dispatch, syncId],
  );

  if (!streams?.length || streams.every((stream) => !stream.points?.length)) {
    return (
      <div className={MetricLegendTabStyle}>
        <div className="name-toolbar">
          <MetricLegend
            streams={streams}
            metricName={metricName}
            deselected={deselected}
            onClick={onLegendClick}
            legends={legends}
          />
        </div>
        <div className={cs("content", mode === "single" && "single-content")}>
          {t("metric.empty")}
        </div>
      </div>
    );
  }

  return (
    <>
      <div className="metric-toolbar">
        {showLegend && (
          <MetricLegend
            streams={streams}
            metricName={metricName}
            deselected={deselected}
            onClick={onLegendClick}
            legends={legends}
          />
        )}
        {actionsProps?.show && (
          <MetricActions dropdown={dropdown} {...actionsProps} />
        )}
      </div>
      <ResponsiveContainer height={height}>
        <AreaChart
          style={{
            backgroundColor: Color.fill.neutral.white,
          }}
          margin={
            showLegend
              ? { top: 10, left: 10, right: 10, bottom: 0 }
              : { top: 20, left: 10, right: 10, bottom: 5 }
          }
          data={areaChartData}
          syncId={syncId}
          onMouseLeave={hidePointer}
          onMouseMove={handleMouseMove}
        >
          <XAxis
            hide={!showXAxis}
            dataKey="t"
            axisLine={false}
            tickLine={false}
            tick={{ fill: "var(--text-neutral-secondary)" }}
            type="number"
            {...xAxisProps}
          />
          <YAxis
            width={200}
            mirror
            allowDataOverflow
            axisLine={false}
            tickLine={false}
            tick={{ fill: "var(--text-neutral-secondary)" }}
            orientation={yAxisAlign}
            {...yAxisProps}
          />
          <Tooltip
            content={
              tooltipProps.format && (
                <TooltipFormatter
                  deselected={deselected}
                  legends={legends}
                  format={tooltipProps.format}
                />
              )
            }
            {...tooltipProps}
          />
          {streams.map((item, index) => {
            if (deselected.includes(item.legend.id)) {
              return null;
            }

            return (
              <Area
                key={index}
                dataKey={`v${index}`}
                stackId={type === GraphType.Stack ? "stack" : undefined}
                stroke={
                  item.legend.stroke
                    ? `${item.legend.color}1A`
                    : item.legend.color
                }
                fill={item.legend.fill}
                isAnimationActive={false}
                activeDot={{
                  stroke: item.legend.color,
                  r: 4,
                  strokeWidth: 2,
                  fill: Color.fill.neutral.white,
                }}
              />
            );
          })}
        </AreaChart>
      </ResponsiveContainer>
    </>
  );
};

export default RenderChart;
