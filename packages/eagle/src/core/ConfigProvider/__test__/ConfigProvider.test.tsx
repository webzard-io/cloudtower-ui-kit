import { parrotI18n, ParrotLngs } from "@cloudtower/parrot";
import { ConfigProvider } from "@src/core/ConfigProvider";
import { act, render } from "@testing-library/react";
import dayjs from "dayjs";
import moment from "moment";
import React from "react";
import { afterEach, describe, expect, it, vi } from "vitest";

describe("ConfigProvider i18n languageChanged cleanup", () => {
  const initialLanguage = parrotI18n.language;

  afterEach(async () => {
    vi.restoreAllMocks();
    if (parrotI18n.language !== initialLanguage) {
      await act(async () => {
        await parrotI18n.changeLanguage(initialLanguage);
      });
    }
  });

  it("removes languageChanged listeners when nested or root providers unmount", async () => {
    const onSpy = vi.spyOn(parrotI18n, "on");
    const offSpy = vi.spyOn(parrotI18n, "off");
    const momentLocaleSpy = vi.spyOn(moment, "locale");
    const dayjsLocaleSpy = vi.spyOn(dayjs, "locale");

    const { rerender, unmount } = render(
      <ConfigProvider theme="dark">
        <ConfigProvider theme="light">
          <div>legacy-region-1</div>
        </ConfigProvider>
      </ConfigProvider>,
    );

    for (let i = 0; i < 3; i += 1) {
      rerender(
        <ConfigProvider theme="dark">
          <div>host-only-{i}</div>
        </ConfigProvider>,
      );
      rerender(
        <ConfigProvider theme="dark">
          <ConfigProvider theme="light">
            <div>legacy-region-{i + 2}</div>
          </ConfigProvider>
        </ConfigProvider>,
      );
    }

    // Remove nested provider while keeping host provider mounted
    rerender(
      <ConfigProvider theme="dark">
        <div>host-active</div>
      </ConfigProvider>,
    );

    type I18nListenerCall = [
      event: string,
      listener?: (...args: any[]) => void,
    ];
    const getAdjustDateLocaleCalls = (calls: I18nListenerCall[]) =>
      calls.flatMap(([event, handler]) =>
        event === "languageChanged" && handler?.name === "adjustDateLocale"
          ? [handler]
          : [],
      );

    const registeredHandlers = getAdjustDateLocaleCalls(onSpy.mock.calls);
    const removedHandlers = getAdjustDateLocaleCalls(offSpy.mock.calls);

    // 1 host + 4 nested mounts = 5 registrations; 4 nested unmounts = 4 removals
    expect(registeredHandlers).toHaveLength(5);
    expect(removedHandlers).toHaveLength(4);

    momentLocaleSpy.mockClear();
    dayjsLocaleSpy.mockClear();

    await act(async () => {
      await parrotI18n.changeLanguage(ParrotLngs.ja);
    });

    // Only the still-mounted host ConfigProvider should react
    expect(momentLocaleSpy).toHaveBeenCalledTimes(1);
    expect(momentLocaleSpy).toHaveBeenCalledWith("ja");
    expect(dayjsLocaleSpy).toHaveBeenCalledTimes(1);
    expect(dayjsLocaleSpy).toHaveBeenCalledWith("ja");

    unmount();

    const finalRemovedHandlers = getAdjustDateLocaleCalls(offSpy.mock.calls);
    expect(finalRemovedHandlers).toHaveLength(registeredHandlers.length);
    expect(new Set(finalRemovedHandlers)).toEqual(new Set(registeredHandlers));

    momentLocaleSpy.mockClear();
    dayjsLocaleSpy.mockClear();

    await act(async () => {
      await parrotI18n.changeLanguage(ParrotLngs.en);
    });

    expect(momentLocaleSpy).not.toHaveBeenCalled();
    expect(dayjsLocaleSpy).not.toHaveBeenCalled();
  });
});
